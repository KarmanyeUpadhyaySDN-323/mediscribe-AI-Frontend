import { Injectable } from '@angular/core';
import { GenericApiService } from './generic-api.service';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { OpenAIEndPoints } from '../../service-end-points/openAI-end-points';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService {

  constructor(
    private genericApiService: GenericApiService
  ) { }

  GetOpenAIResponse(Data: any): Observable<any> {
    return this.genericApiService.post(
      `${environment.presentationApiUrl}` +
      OpenAIEndPoints.OpenAIChat,
      Data
    )
  };
}
