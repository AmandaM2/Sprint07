import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usuario={
    nome:"",
    senha:""
  }

  errorMenssage:string|null=null;

  constructor(private authService: AuthService, private router:Router){}

  login(){
    this.errorMenssage = null;
    this.authService.login(this.usuario).subscribe({
      next:(response) => {
        console.log("login bem sucedido",response);
        this.router.navigate(['/home']);
        },
      error:(err)=>{
        console.error('falha no login');
        this.errorMenssage = err.erro.message||"usuario ou senha invalidos"
      }
    });
  }
}
