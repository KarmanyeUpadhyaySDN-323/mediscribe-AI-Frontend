import { CommonModule } from '@angular/common';
import { Component, ɵgetUnknownElementStrictMode } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OpenAIService } from '../../service/OpenAIservice/open-ai.service';
import { log } from 'node:console';

@Component({
  selector: 'app-ai-chat-bot',
  templateUrl: './ai-chat-bot.component.html',
  standalone: true,
  styleUrl: './ai-chat-bot.component.css',
  imports: [FormsModule, CommonModule]
})
export class AIChatBotComponent {

  messages: { content: string; sender: 'user' | 'bot', isTyping: false | true }[] = [];
  userInput = '';
  isLoading = false;
  isModalOpen = false;
  showMainCategoriesSection = true;
  subcategoryTitle = '';
  inputHeight = '40px';

  constructor(
    private _openAI: OpenAIService
  ) { }

  openModal() {
    this.isModalOpen = true;
    this.showMainCategoriesSection = true;
  }

  showMainCategories() {
    this.showMainCategoriesSection = true;
  }

  showSubcategories(category: string) {
    this.showMainCategoriesSection = false;
    this.subcategoryTitle = category === 'Admin' ? 'Admin Options' : 'Creator Options';
  }

  selectSubcategory(option: string) {
    if (option === 'Course Outline') {
      this.userInput = `Create course outline of Course title: {course title}\nNo of chapters: {3}\nNo of lessons: {2}`;
      this.inputHeight = '120px';
    } else if (option === 'Lesson Plan') {
      this.userInput = 'Generate a lesson plan for...';
    }
    this.isModalOpen = false;
  }

  sendMessage() {

    if (!this.userInput.trim()) {
      return;
    } else {
      this.messages.push({ content: this.userInput, sender: 'user', isTyping: false });
      const userInput = this.userInput;
      this.userInput = '';
      this.messages.push({ content: '', sender: 'bot', isTyping: true });
      this.ChatWithAI(userInput);
    }
    // this.isLoading = true;
    // Simulating an API call
    // setTimeout(() => {
    //   this.isLoading = false;
    //   this.messages.push({ content: `Bot response for: "${userInput}"`, sender: 'bot', isTyping: false });
    // }, 1000);
  }

  ChatWithAIresponse: any;
  ChatWithAI(userinput: string) {

    let data = {
      patientNarrative: userinput
    }
    debugger
    this._openAI.GetOpenAIResponse(data)
      .subscribe(res => {
        debugger
        console.log(res);

        if (res.ok) {
          this.ChatWithAIresponse = res.body.htmlFormat;
          console.log(this.ChatWithAIresponse);

          setTimeout(() => {
            this.messages.pop();
            this.messages.push({
              content: this.ChatWithAIresponse,   // 👈 Use API's htmlFormat directly
              sender: 'bot',
              isTyping: false
            });
            this.messages = [...this.messages]; // trigger change detection
          }, 1500);

        } else {
          setTimeout(() => {
            this.messages.pop();
            this.messages.push({
              content: `Sorry, something went wrong.`,
              sender: 'bot',
              isTyping: false
            });
            this.messages = [...this.messages];
          }, 1500);
        }
      })



  }

  // showTypingEffect(message: any, delay: number) {
  //   this.messages.push({ sender: 'bot', content: '', isTyping: true });
  //   setTimeout(() => {
  //     this.messages.pop();
  //     this.messages.push({ sender: 'bot', content: message, isTyping: false });
  //     this.messages = [...this.messages];
  //   }, delay);
  // }

  handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      this.sendMessage();
    }
  }
}
