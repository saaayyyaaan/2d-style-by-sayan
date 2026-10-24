"""Timeline safety checks that prevent wasted renders or clipped narration."""
import copy,importlib.util,json,pathlib,tempfile,unittest
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('vp',ROOT/'tools/validate_project.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class ProjectValidation(unittest.TestCase):
 def run_case(self,mutate):
  with tempfile.TemporaryDirectory() as tmp:
   p=pathlib.Path(tmp);(p/'story').mkdir();(p/'timeline').mkdir();(p/'voice.wav').touch()
   cfg={'voiceover':'voice.wav','aspect':'9:16','fps':30,'captions':True}
   story={'duration':4,'shots':[{'id':'a','start':0,'end':2,'scene':'room'},{'id':'b','start':2,'end':4,'scene':'face'}],'music':[{'start':0,'end':4,'mood':'playful','intensity':.3}]}
   words={'words':[{'word':'Hello','start':0,'end':1}]};mutate(cfg,story,words)
   for f,v in [('config.json',cfg),('story/shots.json',story),('timeline/words.json',words)]: (p/f).write_text(json.dumps(v))
   return m.validate(p)[0]
 def test_contiguous_project(self):self.assertEqual(self.run_case(lambda c,s,w:None),[])
 def test_gap_is_error(self):self.assertTrue(self.run_case(lambda c,s,w:s['shots'][1].update(start=2.5)))
 def test_sound_after_cut_is_error(self):self.assertTrue(self.run_case(lambda c,s,w:s['shots'][0].update(sfx=[{'at':2.5,'name':'pop'}])))
 def test_caption_after_end_is_error(self):self.assertTrue(self.run_case(lambda c,s,w:w['words'][0].update(end=8)))
 def test_music_gap_is_error(self):self.assertTrue(self.run_case(lambda c,s,w:s['music'][0].update(start=.2)))
if __name__=='__main__':unittest.main()
