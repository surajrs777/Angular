import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {

  num1 : number = 0;
  num2 : number = 0;
  result : number = 0;

  addition(){
    this.result = this.num1 + this.num2;
  }

  subtraction(){
    this.result=this.num1-this.num2;
  }

  multiplication(){
    this.result=this.num1*this.num2;
  }

  division(){
    this.result=this.num1/this.num2;
  }

  inverse(){
    if(this.num1 != 0)
    {
      this.num2 = 0;
      this.result = 1/this.num1;
    }else{
      this.result = 1/this.num2;
    }
  }

  square(){
if(this.num1 != 0)
    {
      this.num2 = 0;
      this.result = this.num1 ** 2;
    }else{
      this.result = this.num2 ** 2;
    }
  }

  squareRoot(){
    if(this.num1 != 0)
    {
      this.num2 = 0;
      this.result = Math.sqrt(this.num1);
    }else{
      this.result = Math.sqrt(this.num2);
    }
  }

  clear(){
    this.num1 = 0;
    this.num2 = 0;
    this.result = 0;
  }
}

