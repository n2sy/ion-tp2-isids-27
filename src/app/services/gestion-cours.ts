import { Service } from '@angular/core';
import { Course } from '../models/course.model';

@Service()
export class GestionCours {
  private allCourses: Course[] = [
    {
      id: 1,
      title: 'Ionic',
      author: 'Abderrahem Ben Harb',
      keywords: ['mobile', 'hybride', 'js'],
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/LogoIonic.png',
    },
    {
      id: 2,
      title: 'Angular',
      author: 'Bilel Mouihbi',
      keywords: ['component', 'directive', 'routing'],
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Angular-logo.png',
    },
    {
      id: 3,
      title: 'React',
      author: 'Siwar Sahraoui',
      keywords: ['props', 'jsx', 'context'],
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/React_Logo_SVG.svg/1280px-React_Logo_SVG.svg.png',
    },
  ];

  deleteCourse(id) {
    // this.allCourses = this.allCourses.filter((course) => course.id != id);
    let i = this.allCourses.findIndex((course) => course.id == id);
    this.allCourses.splice(i, 1);
  }

  getAllCourses() {
    return this.allCourses;
  }

  getCourseById(id: number) {
    return this.allCourses.find((element) => element.id == id);
  }
}
