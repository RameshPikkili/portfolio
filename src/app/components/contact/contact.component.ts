import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css']
})
export class ContactComponent {
    contactForm: FormGroup;
    submitted = false;
    sending = false;
    success = false;

    socials = [
        { name: 'GitHub', icon: '🐙', url: 'https://github.com', handle: '@ramesh-dev' },
        { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com', handle: 'in/ramesh-dev' },
        { name: 'Twitter', icon: '🐦', url: 'https://twitter.com', handle: '@ramesh_codes' },

        { name: 'Instagram', icon: '📸', url: 'https://www.instagram.com/ramesh__runvin/', handle: '@ramesh__runvin' },
        { name: 'YouTube', icon: '▶️', url: 'https://www.youtube.com/@historicalhunters2975', handle: '@historicalhunters2975' },


        { name: 'Email', icon: '✉️', url: 'mailto:ramesh@example.com', handle: 'ramesh@example.com' }
    ];

    constructor(private fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', Validators.required],
            message: ['', [Validators.required, Validators.minLength(20)]]
        });
    }

    get f() { return this.contactForm.controls; }

    onSubmit() {
        this.submitted = true;
        if (this.contactForm.invalid) return;
        this.sending = true;
        setTimeout(() => {
            this.sending = false;
            this.success = true;
            this.contactForm.reset();
            this.submitted = false;
        }, 1800);
    }
}
