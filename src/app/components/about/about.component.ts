import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css']
})
export class AboutComponent {
    stats = [
        { value: '1+', label: 'Year Experience in intership' },
        { value: '10+', label: 'Projects Delivered' },
        // { value: '20+', label: 'Happy Clients' },
        // { value: '1K+', label: 'GitHub Stars' },
        { value: '1200+', label: 'Coding Hours' },

    ];

    interests = ['☕ Coffee Brewing', 'Youtuber traveller', 'Cricket ', '🎮 Game Development', '📚 Tech Books', '🌍 Open Source', '🎵 Music'];
}
