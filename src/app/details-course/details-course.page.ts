import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonIcon,
  IonList,
  IonItem,
  IonButton,
  IonGrid,
  IonCol,
  IonRow,
} from '@ionic/angular';
import { trashOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { ActivatedRoute, Router } from '@angular/router';
import { GestionCours } from '../services/gestion-cours';
import { Course } from '../models/course.model';
import { AlertController } from '@ionic/angular/lazy';
@Component({
  selector: 'app-details-course',
  templateUrl: './details-course.page.html',
  styleUrls: ['./details-course.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonBackButton,
    IonButtons,
    IonIcon,
    IonList,
    IonItem,
    IonButton,
    IonGrid,
    IonCol,
    IonRow,
  ],
})
export class DetailsCoursePage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private courseService = inject(GestionCours);
  private alertCtrl = inject(AlertController);
  selectedCourse: Course;

  constructor() {
    addIcons({ trashOutline });
  }

  ngOnInit() {
    this.selectedCourse = this.courseService.getCourseById(
      Number(this.activatedRoute.snapshot.paramMap.get('courseId')),
    );
  }

  async deleteHandler() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      //  subHeader: 'A Sub Header Is Optional',
      message: 'Etes vous sûr de vouloir supprimer ce cours ?',
      buttons: [
        {
          text: 'Oui',
          handler: () => {
            this.courseService.deleteCourse(this.selectedCourse.id);
            this.router.navigateByUrl('/home');
          },
        },
        'Non',
      ],
    });

    await alert.present();
  }
}
