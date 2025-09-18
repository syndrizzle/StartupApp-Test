document.addEventListener('DOMContentLoaded', () => {

  const enableBtn = document.getElementById('enable');
  const disableBtn = document.getElementById('disable');
  const footer = document.getElementById('elevated-footer');

  if (enableBtn) {
    enableBtn.addEventListener('click', async () => {
      try {
        await window.admin.enable();
        footer.textContent = 'Startup task enabled successfully!';
      } catch (err) {
        footer.textContent = `Failed to enable startup task: ${err.message}`;
      }
    });

  }
  
  if (disableBtn) {
    disableBtn.addEventListener('click', async () => {
      try {
        await window.admin.disable();
        footer.textContent = 'Startup task disabled successfully!';
      } catch (err) {
        footer.textContent = `Failed to disable startup task: ${err.message}`;
      }
    });
  }

});