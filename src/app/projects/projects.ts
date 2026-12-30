import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects = [
    {
      title: 'Flashy',
      description: 'This is a Flashcard wepabb.',
      image: 'link',
      url: 'linkg',
      stack: ['Angular', 'Java Springboot', 'Postgres'],
    },

    {
      title: "CrochetCounter",
      description: 'An Android App to keep track of rows, stitches and time for each project.',
      image: 'link',
      url: 'link',
      stack: ['Kotlin']
    }
  ]
}
