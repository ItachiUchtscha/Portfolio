import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Projects } from './projects/projects';
import { Skill } from './skill/skill';

export const routes: Routes = [
    {path: '', component: Home },
    {path: 'about', component: About},
    {path: 'projects', component: Projects},
    {path: 'skill', component: Skill}
];
