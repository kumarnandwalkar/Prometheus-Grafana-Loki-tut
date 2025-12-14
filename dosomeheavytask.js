function dosomeheavytask() {
  return new Promise((resolve, reject) => {

    // Simulate heavy / slow task (2 seconds)
    setTimeout(() => {
      const success = Math.random() < 0.8; // 80% success

      if (!success) {
        return reject(new Error("Intentional failure occurred"));
      }

      const time = Math.floor(Math.random() * 100) + 1;
      resolve(time);

    }, 2000);
  });
}

module.exports = dosomeheavytask;
