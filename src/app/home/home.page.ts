import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonAvatar,
  IonRouterLink,
  IonButtons,
  IonIcon,
  IonButton,
} from '@ionic/angular';
import { GestionCours } from '../services/gestion-cours';
import type { Course } from '../models/course.model';
import { addOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonAvatar,
    IonRouterLink,
    RouterLink,
    IonButtons,
    IonIcon,
    IonButton,
  ],
})
export class HomePage {
  tabCourses: Course[] = [];
  //constructor(private courseService: GestionCours) {}
  private courseService = inject(GestionCours);
  private router = inject(Router);

  constructor() {
    addIcons({ addOutline });
  }

  goToDetails(id: any) {
    this.router.navigate(['/details', id]);
  }

  ngOnInit() {
    this.tabCourses = this.courseService.getAllCourses();
  }
}
