const display = document.getElementById('valor-actual');
  const displayAnterior = document.getElementById('valor-anterior');

  let numeroActual = '';
  let numeroAnterior = '';
  let operador = '';

  function agregarNumero(numero) {
      if (numero === '.' && numeroActual.includes('.')) return;
      if (numeroActual === '0' && numero !== '.') {
          numeroActual = numero;
      } else {
          numeroActual += numero;
      }
      display.textContent = numeroActual;
  }

  function operar(tipoOperador) {
      if (numeroActual === '') return;

      if (numeroAnterior !== '') {
          calcular();
      }

      numeroAnterior = numeroActual;
      numeroActual = '';
      operador = tipoOperador;
      displayAnterior.textContent = numeroAnterior + ' ' + operador;
      display.textContent = '0';
  }

  function calcular() {
      let resultado;
      const anterior = parseFloat(numeroAnterior);
      const actual = parseFloat(numeroActual);

      if (isNaN(anterior) || isNaN(actual)) return;

      switch (operador) {
          case '+': resultado = anterior + actual; break;
          case '-': resultado = anterior - actual; break;
          case '*': resultado = anterior * actual; break;
          case '/': resultado = anterior / actual; break;
          case '%': resultado = anterior % actual; break;
          default: return;
      }

      numeroActual = resultado;
      operador = '';
      displayAnterior.textContent = '';
      display.textContent = resultado;
  }

  function limpiar() {
      numeroActual = '';
      numeroAnterior = '';
      operador = '';
      displayAnterior.textContent = '';
      display.textContent = '0';
  }

  function borrar() {
      numeroActual = numeroActual.toString().slice(0, -1);
      if (numeroActual === '') {
          display.textContent = '0';
      } else {
          display.textContent = numeroActual;
      }
  }
