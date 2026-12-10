import { Component } from '@angular/core';

interface Pergunta {
  enunciado: string;
  alternativas: string[];
  corretaIndex: number;
  feedbackAcerto: string;
  feedbackErro: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly perguntas: Pergunta[] = [
    {
      enunciado: 'Qual destes itens é uma necessidade para o Lucas?',
      alternativas: [
        'a) Uma capa nova para o celular',
        'b) O caderno para as aulas',
        'c) Um lanche na cantina'
      ],
      corretaIndex: 1,
      feedbackAcerto: 'Acertou! O caderno é essencial para os estudos.',
      feedbackErro: 'Ainda não. Esse item pode esperar; o caderno é essencial para os estudos.'
    },
    {
      enunciado: 'Qual atitude ajuda a separar necessidade de desejo antes de comprar?',
      alternativas: [
        'a) Comprar logo para não perder a promoção',
        'b) Esperar 48 horas e perguntar se precisa mesmo',
        'c) Comprar o que os amigos têm'
      ],
      corretaIndex: 1,
      feedbackAcerto: 'Isso! Esperar ajuda a evitar compras por impulso.',
      feedbackErro: 'Ainda não. Dar um tempo antes de comprar ajuda a decidir melhor.'
    },
    {
      enunciado:
        'Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?',
      alternativas: [
        'a) Comprar o lanche e ver depois como paga a condução',
        'b) Pagar a condução e usar o que sobra com o lanche ou guardar',
        'c) Pedir dinheiro emprestado para fazer os dois'
      ],
      corretaIndex: 1,
      feedbackAcerto: 'Muito bem! Primeiro a necessidade, depois o desejo.',
      feedbackErro: 'Ainda não. A condução é uma necessidade e vem antes do lanche.'
    }
  ];

  indiceAtual = 0;
  respostaSelecionada: number | null = null;
  respostasUsuario: boolean[] = [];
  quizFinalizado = false;
  trilhaContinuada = false;

  get perguntaAtual(): Pergunta {
    return this.perguntas[this.indiceAtual];
  }

  get acertouAtual(): boolean {
    return this.respostaSelecionada === this.perguntaAtual.corretaIndex;
  }

  get totalAcertos(): number {
    return this.respostasUsuario.filter((acertou) => acertou).length;
  }

  get progressoPercentual(): number {
    const licao = this.trilhaContinuada ? 4 : 3;
    return (licao / 8) * 100;
  }

  selecionarAlternativa(index: number): void {
    if (this.respostaSelecionada !== null) {
      return;
    }

    this.respostaSelecionada = index;
    const acertou = index === this.perguntaAtual.corretaIndex;
    this.respostasUsuario.push(acertou);
  }

  proximaPergunta(): void {
    if (this.indiceAtual < this.perguntas.length - 1) {
      this.indiceAtual++;
      this.respostaSelecionada = null;
    } else {
      this.quizFinalizado = true;
    }
  }

  refazerQuiz(): void {
    this.indiceAtual = 0;
    this.respostaSelecionada = null;
    this.respostasUsuario = [];
    this.quizFinalizado = false;
    this.trilhaContinuada = false;
  }

  continuarTrilha(): void {
    this.trilhaContinuada = true;
  }
}