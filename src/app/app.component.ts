import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // Added for the spec/test file
  title = 'country-quiz';

  nickname: string = '';
  loggedIn: boolean = false;

  countries: string[] = [];
  currentQuestion: string | null = null;
  options: string[] = [];
  score: number = 0;
  numQuestions: number = 10;
  questionCount: number = 0;
  gameStarted: boolean = false;

  constructor(private http: HttpClient) {}

  // Login before starting game
  login() {
    if (this.nickname.trim()) {
      this.loggedIn = true;
      this.loadCountries();
    }
  }

  // Load countries from API
  loadCountries() {
    this.http
      .get<any[]>(
        'https://restcountries.com/v3.1/independent?status=true&fields=name'
      )
      .subscribe({
        next: (data) => {
          this.countries = data.map((c) => c.name.common);
          this.startGame();
        },
        error: (err) => console.error('Error loading countries:', err),
      });
  }

  startGame() {
    this.score = 0;
    this.questionCount = 0;
    this.gameStarted = true;
    this.nextQuestion();
  }

  nextQuestion() {
    if (this.questionCount >= this.numQuestions) {
      this.currentQuestion = null;
      this.gameStarted = false;
      return;
    }

    const randomIndex = Math.floor(Math.random() * this.countries.length);
    this.currentQuestion = this.countries[randomIndex];

    const optionsSet = new Set<string>();
    optionsSet.add(this.currentQuestion);
    while (optionsSet.size < 4) {
      const idx = Math.floor(Math.random() * this.countries.length);
      optionsSet.add(this.countries[idx]);
    }
    this.options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    this.questionCount++;
  }

  answer(option: string) {
    if (option === this.currentQuestion) {
      this.score++;
    }
    this.nextQuestion();
  }

  restartGame() {
    this.startGame();
  }
}
