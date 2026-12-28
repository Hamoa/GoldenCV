import { CvTheme } from './cvtheme.interface';
import { Education } from './education.interface';
import { Experience } from './experience.interface';
import { Language } from './language.interface';
import { Profile } from './profile.interface';
import { Skill } from './skill.interface';

export interface Cv {
  id: string;
  title: string;
  userId: string;
  file: string;
  profile: Profile;
  theme: CvTheme;
  experiences: Experience;
  educations: Education;
  skills: Skill;
  languages: Language;
  hobbies?: string[];
  createdAt: Date;
  updatedAt: Date;
}
