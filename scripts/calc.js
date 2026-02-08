let calculation = '';

      function append(value) {
        calculation += value;
        document.getElementById('display').textContent = calculation;
      }

      function calculate() {
        try {
          calculation = eval(calculation).toString();
          document.getElementById('display').textContent = calculation;
        } catch (error) {
          document.getElementById('display').textContent = 'Error';
          calculation = '';
        }
      }

      function clearCalc() {
        calculation = '';
        document.getElementById('display').textContent = '0';
      }