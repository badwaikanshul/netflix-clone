import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {
  landingForm!: FormGroup;
  year = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private router: Router
    ){
    this.landingForm = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]]
      }
    )
  }

  login() {
    this.router.navigate(['/login'])
   };

   getStarted(){
    this.router.navigate(['/signup'],{
      queryParams: {email :this.landingForm.value.email}
    }).then(res => console.log('Navigation:', res));
   }

   reasons=[
    {
      title:'Enjoy on your TV',
      text : 'Watch on smart tvs',
      icon: 'tv'
    },
    {
      title:'Download your shows to watch offline',
      text : 'Watch on smart tvs',
      icon: 'file_download'
    },
    {
      title:'Watch everywhere',
      text : 'Watch on smart tvs',
      icon: 'devices'
    }, {
      title:'Create profile for kids',
      text : 'Watch on smart tvs',
      icon: 'face'
    }
   ]

   faqs = [
    {
      questions: 'What is this?',
      answer: 'This is a sample answer explaining what this is and how it works.'
    },
    {
      questions: 'How does it work?',
      answer: 'It works by processing your request and providing the appropriate response.'
    },
    {
      questions: 'Who can use this?',
      answer: 'Anyone who has access to the application can use this feature.'
    },
    {
      questions: 'Is it free to use?',
      answer: 'Some features may be free, while others may require a subscription or payment.'
    },
    {
      questions: 'How do I create an account?',
      answer: 'Click the Sign Up button, fill in the required details, and verify your email address.'
    },
    {
      questions: 'Can I reset my password?',
      answer: 'Yes. Use the "Forgot Password" option on the login page to reset your password.'
    },
    {
      questions: 'How can I contact support?',
      answer: 'You can reach our support team through the Contact Us page or by sending an email.'
    },
    {
      questions: 'Is my data secure?',
      answer: 'Yes, we use industry-standard security measures to help protect your data.'
    },
    {
      questions: 'Can I access this on mobile devices?',
      answer: 'Yes, the application is designed to work on desktops, tablets, and smartphones.'
    }
  ];
}
