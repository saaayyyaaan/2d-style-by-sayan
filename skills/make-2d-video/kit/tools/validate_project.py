"""Check a project timeline, media paths, captions and sound cues before rendering."""
import argparse,json,math,pathlib,sys

def validate(p):
    errors=[];warnings=[]
    def err(s):errors.append(s)
    try:
        cfg=json.loads((p/'config.json').read_text());story=json.loads((p/'story/shots.json').read_text())
    except (OSError,ValueError) as e:return [str(e)],[]
    def number(v):return isinstance(v,(int,float)) and not isinstance(v,bool) and math.isfinite(v)
    shots=story.get('shots',[]);dur=story.get('duration')
    if not number(dur) or dur<=0:err('duration must be positive');return errors,warnings
    if not shots:err('shots must not be empty')
    ids=set();end=0
    for s in shots:
        sid=s.get('id','<missing>');a=s.get('start');b=s.get('end')
        if sid in ids:err(f'duplicate shot {sid}')
        ids.add(sid)
        if not number(a) or not number(b) or b<=a:err(f'{sid}: invalid start/end');continue
        if abs(a-end)>.001:err(f'{sid}: gap or overlap before shot')
        end=b
        if not s.get('scene'):err(f'{sid}: scene description required')
        for c in s.get('sfx',[]) or []:
            if not number(c.get('at')) or not 0<=c['at']<b-a:err(f'{sid}: SFX outside shot')
    if abs(end-dur)>.001:err('last shot must end at duration')
    if cfg.get('aspect') not in ['9:16','16:9']:err('unsupported aspect')
    if not number(cfg.get('fps')) or not 1<=cfg['fps']<=120:err('fps must be 1–120')
    voice=cfg.get('voiceover')
    if not voice or not (p/voice).is_file():err('voiceover file missing')
    music=story.get('music',[]);end=0
    for m in music:
        a=m.get('start');b=m.get('end')
        if not number(a) or not number(b) or b<=a:err('invalid music interval');continue
        if abs(a-end)>.001:err('music gap/overlap')
        end=b
        if m.get('mood') not in ['mystery','tension','action','wonder','hopeful','sad','triumph','playful','calm','dark','epic']:err('unknown music mood')
        if not number(m.get('intensity',.5)) or not 0<=m.get('intensity',.5)<=1:err('music intensity outside 0–1')
    if music and abs(end-dur)>.001:err('music plan does not cover duration')
    wp=p/'timeline/words.json'
    if cfg.get('captions'):
        if not wp.exists():err('captions enabled without word timings')
        else:
            try:
                v=json.loads(wp.read_text());words=v.get('words',[]) if isinstance(v,dict) else v;prev=-1
                if not words:err('empty caption timeline')
                for w in words:
                    a=w.get('start');b=w.get('end')
                    if not number(a) or not number(b) or a<prev or b<=a or b>dur+.05:err('invalid caption times');break
                    if not isinstance(w.get('word'),str) or not w['word'].strip():err('empty caption word')
                    prev=b
            except (ValueError,TypeError,AttributeError):err('invalid words JSON')
    if cfg.get('style')=='sayan' and cfg.get('bars') not in [None,'none',0]:warnings.append('Sayan default uses no bars')
    return errors,warnings
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--project',required=True);args=a.parse_args();errors,warnings=validate(pathlib.Path(args.project))
    for w in warnings:print('WARNING:',w)
    for e in errors:print('ERROR:',e)
    if not errors:print('PASS: project timeline, media paths, captions and sound cues')
    sys.exit(bool(errors))
