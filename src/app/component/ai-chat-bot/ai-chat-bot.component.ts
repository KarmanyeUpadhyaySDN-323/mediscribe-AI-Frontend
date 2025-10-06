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

   ngOnInit(): void {
    // Add a welcome message on page load
    this.messages.push({
      content: "Hi! How are you? I’m MediScribe AI. How can I help you with your medical questions today?",
      sender: 'bot',
      isTyping: false
    });
  }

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
    const data = { patientNarrative: userinput };

    this._openAI.GetOpenAIResponse(data).subscribe({
      next: (res) => {
        if (res?.ok && res.body) {
          const result = res.body;
          const plan = result.plan || {};

          const isPlanEmpty =
            (!plan.investigations?.length) &&
            (!plan.medications?.length) &&
            (!plan.lifestyleAdvice?.length) &&
            (!plan.referrals?.length) &&
            (!plan.monitoring?.length);

          let messageContent = '';

          if (isPlanEmpty) {
            messageContent = "I'm sorry, I don't have enough information on this topic. " +
              "Please ask something related to healthcare and your symptoms only, so I can assist you better.";
          }
          else {
            // Build normal SOAP HTML if plan has content
            messageContent = this.buildSOAPHTML(result);
          }

          setTimeout(() => {
            this.messages.pop();
            this.messages.push({
              content: messageContent,
              sender: 'bot',
              isTyping: false
            });
            this.messages = [...this.messages];
          }, 1000);

        } else {
          this.showErrorMessage();
        }
      },
      error: () => this.showErrorMessage()
    });
  }


  buildSOAPHTML(result: any): string {
    const plan = result.plan || {};

    // Check if all plan sections are empty
    const isPlanEmpty =
      (!plan.investigations?.length) &&
      (!plan.medications?.length) &&
      (!plan.lifestyleAdvice?.length) &&
      (!plan.referrals?.length) &&
      (!plan.monitoring?.length);

    // If plan is empty, show a message instead of plan details
    let planContent = '';
    if (isPlanEmpty) {
      planContent = `<p>Please ask something related to healthcare and your symptoms only.</p>`;
    } else {
      if (plan.investigations?.length) {
        planContent += `
        <h4>Investigations</h4>
        <ul>${plan.investigations.map((i: string) => `<li>${i}</li>`).join('')}</ul>
      `;
      }
      if (plan.medications?.length) {
        planContent += `
        <h4>Medications</h4>
        <ul>${plan.medications.map((m: string) => `<li>${m}</li>`).join('')}</ul>
      `;
      }
      if (plan.lifestyleAdvice?.length) {
        planContent += `
        <h4>Lifestyle Advice</h4>
        <ul>${plan.lifestyleAdvice.map((a: string) => `<li>${a}</li>`).join('')}</ul>
      `;
      }
      if (plan.referrals?.length) {
        planContent += `
        <h4>Referrals</h4>
        <ul>${plan.referrals.map((r: string) => `<li>${r}</li>`).join('')}</ul>
      `;
      }
      if (plan.monitoring?.length) {
        planContent += `
        <h4>Monitoring</h4>
        <ul>${plan.monitoring.map((m: string) => `<li>${m}</li>`).join('')}</ul>
      `;
      }
    }

    const html = `
    <div class="soap-container">
      <h2>SOAP Note</h2>

      <h3>Subjective</h3>
      <p>${result.subjective || 'No data available.'}</p>

      <h3>Objective</h3>
      <p>${result.objective || 'No data available.'}</p>

      <h3>Assessment</h3>
      <p>${result.assessment || 'No data available.'}</p>

      <h3>Plan</h3>
      ${planContent}
    </div>
  `;

    return html;
  }


  showErrorMessage() {
    setTimeout(() => {
      this.messages.pop(); // remove typing indicator
      this.messages.push({
        content: `⚠️ Sorry, something went wrong. Please try again later.`,
        sender: 'bot',
        isTyping: false
      });
      this.messages = [...this.messages];
    }, 1000);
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
