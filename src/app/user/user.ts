import { Component, input, computed, Input, signal, Output, EventEmitter } from '@angular/core';
import { DUMMY_USERS } from '../dummy users';
import { type UserA } from './user.model';
import { Card } from '../shared/card/card';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({required: true}) user!: UserA;
  @Input({required: true}) selected!: boolean;
  @Output() select = new EventEmitter<string>();
  // avatar = input.required<string>();
  // name = input.required<string>();
  // select = output.required<string>();
  // selectedUser = signal(DUMMY_USERS[randomIndex]);

  get imagePath(){
    return 'assets/users/' + this.user.avatar
  }
  // imagePath = computed(() => {'assets/users/' + this.avatar()});

  onSelectUser() {
    this.select.emit(this.user.id);
    // const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    // this.selectedUser.set(DUMMY_USERS[randomIndex]);
  }
}
