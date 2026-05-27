import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TD-Form';

  @ViewChild('signUp') signUp !:NgForm

  mocArr =[
    {contactMode :'phone'},
    {contactMode : 'email'},
    {contactMode : 'fax'},
  
  ]
  userDetails ={

    "userName": "ushabr",
    "email": "usha@gmail.com",
    "secrectQuestion": "favBook",
    "answer": "good",
    "isSubscribed": true,
    "modeOfContact": "phone"


  }
onSubmit(){
 if(this.signUp.invalid){
  //mark every control as touched
  this.signUp.form.markAllAsTouched()
  return
 }
 console.log(this.signUp);
  console.log(this.signUp.value);

 
}

onEdit(){
  this.signUp.form.patchValue(this.userDetails)
}
}
