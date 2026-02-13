let highestZ = 1;

class Paper {
  holdingPaper = false;
  prevMouseX = 0;
  prevMouseY = 0;

  currentPaperX = 0;
  currentPaperY = 0;

  init(paper) {

    paper.addEventListener('mousedown', (e) => {
      this.holdingPaper = true;

      paper.style.zIndex = highestZ++;
      paper.style.cursor = 'grabbing';

      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.holdingPaper) return;

      const dx = e.clientX - this.prevMouseX;
      const dy = e.clientY - this.prevMouseY;

      this.currentPaperX += dx;
      this.currentPaperY += dy;

      paper.style.transform =
        `translate(${this.currentPaperX}px, ${this.currentPaperY}px)`;

      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;
    });

    document.addEventListener('mouseup', () => {
      this.holdingPaper = false;
      paper.style.cursor = 'grab';
    });
  }
}

document.querySelectorAll('.paper').forEach(paper => {
  new Paper().init(paper);
});
