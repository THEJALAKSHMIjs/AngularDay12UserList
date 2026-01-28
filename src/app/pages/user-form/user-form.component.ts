import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit {

  user: User = {
    name: '',
    email: '',
    age: 0
  };

  isEdit = false;

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    // ✅ Prevent NaN error
    if (idParam && !isNaN(Number(idParam))) {
      const id = Number(idParam);
      this.isEdit = true;

      this.userService.getUser(id).subscribe({
        next: (data) => {
          this.user = data;
        },
        error: () => {
          alert('User not found!');
          this.router.navigate(['/']);
        }
      });
    }
  }

  saveUser() {
    // ✅ UPDATE
    if (this.isEdit && this.user.id !== undefined) {
      this.userService.updateUser(this.user.id, this.user).subscribe(() => {
        alert('User updated successfully!');
        this.router.navigate(['/']);
      });
    } 
    // ✅ CREATE
    else {
      this.userService.addUser(this.user).subscribe(() => {
        alert('User added successfully!');
        this.router.navigate(['/']);
      });
    }
  }
}
