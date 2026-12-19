export const TicTacToe = {
  el: null,
  isGameEnd: false,
  isXTurn: true,
  alertTimer: null,

  // null — пустая клетка. После хода здесь будет 'X' или 'O'.
  matrix: [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ],

  // Три строки, две диагонали и три столбца. Координаты — [строка, столбец].
  wonCombinations: [
    [[1, 1], [1, 2], [1, 3]],
    [[2, 1], [2, 2], [2, 3]],
    [[3, 1], [3, 2], [3, 3]],
    [[1, 1], [2, 2], [3, 3]],
    [[1, 3], [2, 2], [3, 1]],
    [[1, 1], [2, 1], [3, 1]],
    [[1, 2], [2, 2], [3, 2]],
    [[1, 3], [2, 3], [3, 3]],
  ],

  init({el, onMove}) {
    this.el = el
    this.onMove = onMove
    this.boxes = el.querySelectorAll('.tic-tac-toe__ceil')
    return this
  },

  startGame() {
    this.initListeners()
    this.onMove(this.isXTurn)
  },

  initListeners() {
    this.boxes.forEach(box => {
      box.addEventListener('click', () => {
        if (this.isGameEnd || !this.isBlockEmpty(box)) {
          return
        }

        this.setBlockValue(box)
        this.setBlockDom(box)

        // Даже на последнем ходу сначала проверяем победу.
        if (this.checkForWin()) {
          this.setGameEndStatus('Победил ' + this.getCurrentTurnValue())
        } else if (!this.checkHasEmptyBlocks()) {
          this.setGameEndStatus('Ничья!')
        } else {
          this.changeTurnValue()
          this.onMove(this.isXTurn)
        }
      })
    })
  },

  getBlockPosition(target) {
    return [target.dataset.row, target.dataset.col]
  },

  isBlockEmpty(target) {
    const [row, col] = this.getBlockPosition(target)
    // В HTML нумерация начинается с 1, а в массиве — с 0.
    return this.matrix[row - 1][col - 1] === null
  },

  setBlockValue(target, clear = false) {
    const [row, col] = this.getBlockPosition(target)

    if (clear) {
      this.matrix[row - 1][col - 1] = null
    } else {
      this.matrix[row - 1][col - 1] = this.getCurrentTurnValue()
    }
  },

  setBlockDom(target, clear = false) {
    if (clear) {
      target.textContent = ''
    } else {
      target.textContent = this.getCurrentTurnValue()
    }
  },

  getCurrentTurnValue() {
    if (this.isXTurn) {
      return 'X'
    }
    return 'O'
  },

  changeTurnValue() {
    this.isXTurn = !this.isXTurn
  },

  checkForWin() {
    const player = this.getCurrentTurnValue()

    for (const combination of this.wonCombinations) {
      let matches = 0

      for (const [row, col] of combination) {
        if (this.matrix[row - 1][col - 1] === player) {
          matches++
        }
      }

      if (matches === 3) {
        return true
      }
    }
    return false
  },

  checkHasEmptyBlocks() {
    for (const row of this.matrix) {
      if (row.includes(null)) {
        return true
      }
    }
    return false
  },

  setGameEndStatus(message) {
    this.isGameEnd = true

    // Даём браузеру время показать последний ход перед сообщением.
    this.alertTimer = setTimeout(() => {
      alert(message)
    }, 100)
  },

  restartGame() {
    clearTimeout(this.alertTimer)
    this.isGameEnd = false
    this.isXTurn = true

    this.boxes.forEach(box => {
      this.setBlockValue(box, true)
      this.setBlockDom(box, true)
    })

    this.onMove(this.isXTurn)
  }
}
