import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  workPlaceTotalDataEfficiencyScore: number = 350;
  workPlaceTotalPolicyScore: number = 350;
  workPlaceTotalTechnologyScore: number = 200;
  workPlaceTotalSustainabilityScore: number = 100;

  constructor() { }

  calculationOfWorkPlaceTotalScore(data: any) {
    let noOfEmployees = 0;
    let noOfDesks = 0;
    let noOfMeetingRooms = 0;
    let question1 = 0;
    let question2 = 0;
    let question2Option  = '';
    let question3 = 0;
    let question3Option = '';
    let question4 = 0;
    let question5Desk = 0;
    let question5MeetingRoom = 0;
    let question5Employee = 0;
    let question6 = 0;
    let question7 = 0;
    let question8 = 0;
    let question9 = 0;
    let question10 = 0;
    let question11 = 0;
    let question12 = 0;
    let question13 = 0;
    for(let i = 0; i < data.length; i++) {
      if(data[i].questionId === 1) {
        noOfEmployees = data[i].answer.employees;
        question1 = data[i].answer.desks/data[i].answer.employees;
        noOfDesks = data[i].answer.desks;
        noOfMeetingRooms = data[i].answer.meetingRooms;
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
      else if(data[i].questionId === 4) {       // will come to question 4 later
        let noOfMeetingRooms = data[i].answer.meetingRooms;
        let metToEmpRatio = noOfMeetingRooms / noOfEmployees;
        switch(question2Option) {
          case 'Fixed Desk':
            break;
          case 'Hybrid Approach':
            break;
          case 'Hot Desking':
            break;
          default:
            break;
        }
      }
      else if(data[i].questionId === 5) {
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
      else if(data[i].questionId === 7) {
        question7 = data[i].answer;
      }
    }

    return {
      question1: question1,
      question2: question2,
      question3: question3,
      question4: question4,
      question5Desk: question5Desk,
      question5MeetingRoom: question5MeetingRoom,
      question5Employee: question5Employee,
      question6: question6,
      question7: question7,
      question8: question8,
      question9: question9,
      question10: question10,
      question11: question11,
      question12: question12,
      question13: question13
    }
  }
  
}
