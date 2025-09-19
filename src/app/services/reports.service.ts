import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  workPlaceTotalDataEfficiencyScore: number = 350;
  workPlaceTotalPolicyScore: number = 350;
  workPlaceTotalTechnologyScore: number = 200;
  workPlaceTotalSustainabilityScore: number = 100;

  scoreData: any;

  setScoreData(data: any) {
    this.scoreData = data;
  }

  getScoreData() {
    return this.scoreData;
  }

  constructor() { }

  calculationOfWorkPlaceTotalScore(data: any) {
    let noOfEmployees = 0;
    let noOfDesks = 0;
    let noOfMeetingRooms = 0;
    let question1 = 0;
    let question1Desk = 0;
    let question1Employee = 0;
    let question2 = 0;
    let question2Option  = '';
    let question3 = 0;
    let question3Option = '';
    let question4 = 0;
    let question5Desk = 0;
    let question5MeetingRoom = 0;
    let question5Employee = 0;
    let question5 = 0;
    let question6 = 0;
    let question7 = 0;
    let question8 = 0;
    let question9 = 0;
    let question10 = 0;
    let question10Option = [];
    let question11 = 0;
    let question12 = 0;
    let question13 = 0;
    for(let i = 0; i < data.length; i++) {
      if(data[i].questionId === 1) {
        noOfEmployees = data[i].answer.employees;
        question1Employee = data[i].answer.employees;
        question1Desk = data[i].answer.desks;
        question1 = data[i].answer.desks/data[i].answer.employees;
        noOfDesks = data[i].answer.desks;
      }
      else if(data[i].questionId === 2) {
        question2Option = data[i].answer;
        if(data[i].answer === 'Fixed Desk') {
          if(question1 >= 0.9 && question1 <= 1.1) {
            question2 = 150;
          } else {
            question2 = 100;
          }
        } else if(data[i].answer === 'Hybrid Approach') {
          if(question1 < 0.9) {
            question2 = 150;
          } else {
            question2 = 100;
          }
        } else if(data[i].answer === 'Hot Desking') {
          if(question1 > 1.1) {
            question2 = 150;
          } else {
            question2 = 100;
          }
        }
      }
      else if(data[i].questionId === 3) {
        question3Option = data[i].answer;
        let educationScore = 0;
        let financeScore = 0;
        let technologyScore = 0;
        let govtScore = 0;
        let healthcareScore = 0;
        let retailScore = 0;
        let manufacturingScore = 0;
        let buisinessConsultingScore = 0;

        switch(question2Option) {
          case 'Fixed Desk':
            educationScore = Math.abs(question1 - 0.9)/0.9;
            financeScore = Math.abs(question1 - 0.8)/0.8;
            technologyScore = Math.abs(question1 - 0.7)/0.7;
            govtScore = Math.abs(question1 - 0.85)/0.85;
            healthcareScore = Math.abs(question1 - 1.0)/1.0;
            retailScore = Math.abs(question1 - 0.9)/0.9;
            manufacturingScore = Math.abs(question1 - 1.0)/1.0;
            buisinessConsultingScore = Math.abs(question1 - 0.9)/0.9;
            break;
          case 'Hybrid Approach':
            educationScore = Math.abs(question1 - 0.85)/0.85;
            financeScore = Math.abs(question1 - 0.7)/0.7;
            technologyScore = Math.abs(question1 - 0.6)/0.6;
            govtScore = Math.abs(question1 - 0.8)/0.8;
            healthcareScore = Math.abs(question1 - 1.0)/1.0;
            retailScore = Math.abs(question1 - 0.9)/0.9;
            manufacturingScore = Math.abs(question1 - 1.0)/1.0;
            buisinessConsultingScore = Math.abs(question1 - 0.85)/0.85;
            break;
          case 'Hot Desking':
            educationScore = Math.abs(question1 - 0.64)/0.64;
            financeScore = Math.abs(question1 - 0.53)/0.53;
            technologyScore = Math.abs(question1 - 0.45)/0.45;
            govtScore = Math.abs(question1 - 0.65)/0.65;
            healthcareScore = Math.abs(question1 - 0.75)/0.75;
            retailScore = Math.abs(question1 - 0.78)/0.78;
            manufacturingScore = Math.abs(question1 - 0.75)/0.75;
            buisinessConsultingScore = Math.abs(question1 - 0.64)/0.64;
            break;
        }

        if(data[i].answer === 'Education') {
          question3 = 100*(1-educationScore);
        }
        else if(data[i].answer === 'Financial Services') {
          question3 = 100*(1-financeScore);
        }
        else if(data[i].answer === 'Technology') {
          question3 = 100*(1-technologyScore);
        }
        else if(data[i].answer === 'Government') {
          question3 = 100*(1-govtScore);
        }
        else if(data[i].answer === 'Healthcare') {
          question3 = 100*(1-healthcareScore);
        }
        else if(data[i].answer === 'Retail') {
          question3 = 100*(1-retailScore);
        }
        else if(data[i].answer === 'Manufacturing') {
          question3 = 100*(1-manufacturingScore);
        }
        else if(data[i].answer === 'Buisiness Consulting') {
          question3 = 100*(1-buisinessConsultingScore);
        }
        else {
          question3 = 0;
        }
        if(question3 > 100) {
          question3 = 100;
        }
      }
      else if(data[i].questionId === 4) {
        noOfMeetingRooms = data[i].answer;
        let metToEmpRatio = noOfMeetingRooms / noOfEmployees;
        switch(question2Option) {
          case 'Fixed Desk':
            if(metToEmpRatio > 0.1) {
              question4 = 50;
            } else {
              question4 = 100;
            }
            break;
          case 'Hybrid Approach':
            if(metToEmpRatio < 0.053) {
              question4 = 50;
            } else if(metToEmpRatio >= 0.053 && metToEmpRatio <= 0.06) {
              question4 = 60;
            } else {
              question4 = 100;
            }
            break;
          case 'Hot Desking':
            if(metToEmpRatio < 0.03) {
              question4 = 50;
            } else if(metToEmpRatio >= 0.03 && metToEmpRatio <= 0.06) {
              question4 = 60;
            } else {
              question4 = 100;
            }
            break;
          default:
            question4 = 0;
            break;
        }
      }
      else if(data[i].questionId === 5) {
        question5 = data[i].answer;
        const projectedEmployees = noOfEmployees * (1 + data[i].answer / 100);
        question5Employee = projectedEmployees;
        const requiredDesks = projectedEmployees * question1;
        const requiredMeetingRooms = projectedEmployees * (noOfMeetingRooms / noOfEmployees);
        question5Desk = Math.round(requiredDesks - noOfDesks);
        question5MeetingRoom = Math.round(requiredMeetingRooms - noOfMeetingRooms);
      }
      else if(data[i].questionId === 6) {
        let question6Variance = 0;
        switch(question3Option) {
          case 'Education':
            question6Variance = Math.abs(data[i].answer - 3.5)/3.5;
            break;
          case 'Financial Services':
            question6Variance = Math.abs(data[i].answer - 4)/4;
            break;
          case 'Technology':
            question6Variance = Math.abs(data[i].answer - 3)/3;
            break;
          case 'Government':
            question6Variance = Math.abs(data[i].answer - 4)/4;
            break;
          case 'Healthcare':
            question6Variance = Math.abs(data[i].answer - 3.5)/3.5;
            break;
          case 'Retail':
            question6Variance = Math.abs(data[i].answer - 3)/3;
            break;
          case 'Manufacturing':
            question6Variance = Math.abs(data[i].answer - 4.5)/4.5;
            break;
          case 'Buisiness Consulting':
            question6Variance = Math.abs(data[i].answer - 3.5)/3.5;
            break;
          default:
            break;
        }
        question6 = 150*(1-question6Variance);
      }
      else if(data[i].questionId === 7) { //wait
        question7 = data[i].answer;
      }
      else if(data[i].questionId === 8) {
        if(data[i].optionNumber === 1) {
          question8 = 50;
        }
        else if(data[i].optionNumber === 2) {
          question8 = 20;
        }
        else if(data[i].optionNumber === 3) {
          question8 = 30;
        }
        else {
          question8 = 0;
        }
      }
      else if(data[i].questionId === 9) {
        if(data[i].optionNumber === 1) {
          question9 = 20;
        }
        else if(data[i].optionNumber === 2) {
          question9 = 30;
        }
        else if(data[i].optionNumber === 3) {
          question9 = 50;
        }
        else {
          question9 = 0;
        }
      }
      else if(data[i].questionId === 10) {
        question10 = 0;
        question10Option = data[i].answer;
        if(data[i].answer.includes('Team Chat & Messaging')) {
          question10 += 20;
        }
        if(data[i].answer.includes('Video Conferencing')) {
          question10 += 10;
        }
        if(data[i].answer.includes('Email & Calendar')) {
          question10 += 10;
        }
        if(data[i].answer.includes('Document Collaboration & Cloud Storage')) {
          question10 += 10;
        }
        if(data[i].answer.includes('Project & Task Management')) {
          question10 += 20;
        }
        if(data[i].answer.includes('Workspace & Resource Booking')) {
          question10 += 30;
        }
      }
      else if(data[i].questionId === 11) {
        if(data[i].optionNumber === 1) {
          question11 = 50;
        }
        else if(data[i].optionNumber === 2) {
          question11 = 25;
        }
        else if(data[i].optionNumber === 3) {
          question11 = 10;
        }
        else {
          question11 = 0;
        }
      }
      else if(data[i].questionId === 12) {
        if(data[i].optionNumber === 1) {
          question12 = 50;
        }
        else if(data[i].optionNumber === 2) {
          question12 = 30;
        }
        else if(data[i].optionNumber === 3) {
          question12 = 20;
        }
        else {
          question12 = 0;
        }
      }
      else if(data[i].questionId === 13) {
        if(data[i].optionNumber === 1) {
          question13 = 25;
        }
        else if(data[i].optionNumber === 2) {
          question13 = 10;
        }
        else if(data[i].optionNumber === 3) {
          question13 = 50;
        }
        else {
          question13 = 0;
        }
      }
      }
    
      const scoreData = {
        question1: question1,
        question1Desk: question1Desk,
        question1Employee: question1Employee,
        question2: question2,
        question3: question3,
        question4: question4,
        question5: question5,
        question5Desk: question5Desk,
        question5MeetingRoom: question5MeetingRoom,
        question5Employee: question5Employee,
        question6: question6,
        question7: question7,
        question8: question8,
        question9: question9,
        question10: question10,
        question10Option: question10Option,
        question11: question11,
        question12: question12,
        question13: question13
      }
    this.setScoreData(scoreData);
    return scoreData;
  }
  
}
