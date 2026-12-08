import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Project {
  slug: string;
  title: string;
  kind: string;
  icon: string;
  description: string;
  tags: string[];
  cover?: string;
  coverStyle: 'shot' | 'icon' | 'art';
  accent: string;
}

interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css']
})
export class LandingComponent {
  menuOpen = false;
  readonly year = new Date().getFullYear();

  readonly projects: Project[] = [
    {
      slug: 'smartrecruit',
      title: 'SmartIRecruit',
      kind: 'IA · Full Stack',
      icon: '🤖',
      description:
        'Plataforma de reclutamiento que filtra CVs con un LLM y analiza las emociones del candidato en entrevistas grabadas con visión por computadora.',
      tags: ['React', 'Django', 'Groq API', 'DeepFace', 'OpenCV'],
      cover: 'images/proyectos/smartrecruit/dashboard.png',
      coverStyle: 'shot',
      accent: '#8b5cf6'
    },
    {
      slug: 'gestion-tributaria',
      title: 'Gestión Tributaria · NUAM',
      kind: 'Web · Full Stack',
      icon: '📊',
      description:
        'Sistema web para que NUAM inscriba, filtre y administre instrumentos financieros y su documentación tributaria de forma segura.',
      tags: ['Angular', 'Django', 'Python', 'CRUD'],
      cover: 'images/proyectos/gestion-tributaria/home.png',
      coverStyle: 'shot',
      accent: '#3b82f6'
    },
    {
      slug: 'stream-clipper',
      title: 'Stream Clipper',
      kind: 'Escritorio · Rust',
      icon: '🎬',
      description:
        'App de escritorio que encuentra los mejores momentos de un VOD: analiza el audio, transcribe con Whisper, detecta kills de LoL por OCR y exporta clips 16:9 y 9:16 con ffmpeg.',
      tags: ['Rust', 'egui', 'ffmpeg', 'Whisper', 'IA'],
      cover: 'images/proyectos/stream-clipper/icon.png',
      coverStyle: 'icon',
      accent: '#22d3ee'
    },
    {
      slug: 'backup-secretary',
      title: 'Backup Secretary',
      kind: 'API · Chatbot IA',
      icon: '💬',
      description:
        'API de un chatbot de ventas para WhatsApp: responde con IA, transcribe audios, detecta leads y avisa al vendedor con notificaciones push. Multi-tenant y desplegada en Azure.',
      tags: ['Django REST', 'Groq', 'MongoDB', 'PostgreSQL', 'Azure'],
      coverStyle: 'art',
      accent: '#34d399'
    }
  ];

  readonly skills: SkillGroup[] = [
    { title: 'Frontend', icon: '🎨', items: ['Angular', 'TypeScript', 'React', 'HTML', 'CSS'] },
    { title: 'Backend', icon: '⚙️', items: ['Django', 'Django REST', 'Python', 'APIs REST', 'JWT'] },
    { title: 'Datos', icon: '🗄️', items: ['PostgreSQL', 'MongoDB'] },
    { title: 'IA y escritorio', icon: '🧠', items: ['Groq / LLMs', 'Whisper', 'OpenCV', 'Rust', 'ffmpeg'] },
    { title: 'DevOps', icon: '🚀', items: ['Git', 'GitHub Actions', 'Azure App Service'] }
  ];

  constructor(private router: Router) {}

  scrollToSection(sectionId: string): void {
    this.menuOpen = false;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  navigateToProject(projectName: string): void {
    this.router.navigate(['/proyecto', projectName]);
  }
}
