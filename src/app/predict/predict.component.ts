import { Component } from '@angular/core';
import { TumordetectionService } from '../tumordetection.service';

@Component({
  selector: 'app-predict',
  standalone: false,
  templateUrl: './predict.component.html',
  styleUrl: './predict.component.css'
})
export class PredictComponent 
{
  selectedFile: File | null = null;
  prediction: string = '';
  imageUrl: string | ArrayBuffer | null = null;
  isLoading: boolean = false;

  constructor(private imageService: TumordetectionService) {}

  // Capture the selected file
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.previewImage();
  }

  // Handle Drag & Drop Upload
  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    if (event.dataTransfer?.files.length) {
      this.selectedFile = event.dataTransfer.files[0];
      this.previewImage();
    }
  }

  // Preview Selected Image
  previewImage() {
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imageUrl = e.target?.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  // Upload file and process prediction
  uploadFile() {
    if (!this.selectedFile) {
      alert('Please select an image first.');
      return;
    }

    this.isLoading = true;
    this.imageService.uploadImage(this.selectedFile).subscribe(
      response => {
        this.prediction = response.predicted_class;
        this.isLoading = false;
      },
      error => {
        console.error('Error uploading file:', error);
        this.prediction = 'Error detecting tumor. Try again.';
        this.isLoading = false;
      }
    );
  }
}
