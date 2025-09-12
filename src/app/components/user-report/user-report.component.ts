import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { EmailComponent } from '../email/email.component';

@Component({
  selector: 'app-user-report',
  imports: [EmailComponent],
  templateUrl: './user-report.component.html',
  styleUrl: './user-report.component.scss'
})
export class UserReportComponent implements OnInit {

  showEmailPopUp: boolean = true;

  constructor(private _dataService: DataService) {

  }

  ngOnInit(): void {
    const userData = this._dataService.getUserData();
    if (userData.email) {
      this.showEmailPopUp = false;
    }
  }



}
