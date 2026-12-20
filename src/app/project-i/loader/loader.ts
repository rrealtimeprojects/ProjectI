import { Component, inject } from '@angular/core';
import { LoaderService } from '../../services/loader.service';



@Component({
  selector: 'app-loader',
  standalone: true,
  templateUrl: './loader.html',
  styleUrl: './loader.css'
})
export class LoaderComponent {

  readonly loaderService = inject(LoaderService);

}

