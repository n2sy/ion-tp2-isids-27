import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonInput,
  IonLabel,
  IonButton,
  IonChip,
  ActionSheetController,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
} from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { camera, image } from 'ionicons/icons';

import { addIcons } from 'ionicons';
import { from } from 'rxjs';
import { Photos } from '../services/photos';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  imports: [
    JsonPipe,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonInput,
    IonLabel,
    IonButton,
    IonChip,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonItem,
  ],
})
export class AddCoursePage implements OnInit {
  addCourseForm: FormGroup = new FormGroup({
    title: new FormControl(null, [
      Validators.required,
      Validators.minLength(5),
    ]),
    author: new FormControl('Nidhal'),
    logo: new FormControl(),
  });
  inputKeyword: string = '';
  tabKeywords: string[] = [];
  //tabPhotos: string[] = [];
  tabPhotos = signal<any>([]);
  private photoSer = inject(Photos);
  private toastCtrl = inject(ToastController);
  private actionSheetCtrl = inject(ActionSheetController);

  addKeyword() {
    if (this.tabKeywords.indexOf(this.inputKeyword) == -1) {
      this.tabKeywords.push(this.inputKeyword);
    } else this.presentToast('Mot-clé existant', 'danger');
    this.inputKeyword = '';
  }

  deleteKeyword(i) {
    this.tabKeywords.splice(i, 1);
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Ajouter une photo',
      buttons: [
        {
          text: 'Prendre une photo',
          icon: 'camera',
          handler: async () => {
            let result = await this.photoSer.prendrePhoto();
            this.tabPhotos.update((previousValue) => {
              return [...previousValue, result];
            });
          },
        },
        {
          text: 'Choisir depuis la galerie',
          icon: 'image',
          handler: async () => {
            let newTabPhotos = await this.photoSer.selectionnerPhotos();
            // this.tabPhotos = [...newTabPhotos];
            this.tabPhotos.update((previousValue) => {
              return [...previousValue, ...newTabPhotos];
            });
            console.log(this.tabPhotos());
          },
        },
      ],
    });

    await actionSheet.present();
  }

  async presentToast(msg, cl) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 1500,
      position: 'bottom',
      color: cl,
    });

    await toast.present();
  }

  section = 'ISIDS';
  constructor() {
    addIcons({ camera, image });
  }

  submitHandler() {
    console.log(this.addCourseForm);
  }

  ngOnInit() {}
}
