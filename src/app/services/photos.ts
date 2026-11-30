import { Service } from '@angular/core';
import { Camera } from '@capacitor/camera';

@Service()
export class Photos {
  async prendrePhoto() {
    let photo = await Camera.takePhoto({
      quality: 80,
    });
    return photo.webPath;
  }

  async selectionnerPhotos() {
    let photos = await Camera.chooseFromGallery({
      allowMultipleSelection: true,
      limit: 5,
    });
    console.log(photos);
    let tabWebPaths = photos.results.map((element) => {
      return element.webPath;
    });

    console.log(tabWebPaths);
  }
}
