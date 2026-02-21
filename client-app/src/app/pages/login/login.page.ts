import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class LoginPage {
  username = ''; password = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController,
    private loadingCtrl: LoadingController
  ) { }

  async onLogin() {
    if (!this.username || !this.password) {
      this.showToast('Username dan password wajib diisi', 'warning');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Menghubungkan ke server...',
      spinner: 'crescent'
    });
    await loading.present();

    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: async (res) => {
        await loading.dismiss();
        this.auth.saveSession(res.token, res.user);
        this.router.navigate(['/home']);
      },
      error: async (err) => {
        await loading.dismiss();
        const msg = err.error?.error || 'Login Gagal. Periksa koneksi atau kredensial.';
        this.showToast(msg, 'danger');
      }
    });
  }

  async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2000, color, position: 'bottom' });
    t.present();
  }
}