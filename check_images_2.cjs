const ids = [
  '1516321318423-f06f85e504b3',
  '1485827404703-89b55fcc595e',
  '1526374965328-7f61d4dc18c5',
  '1498050108023-c5249f4df085',
  '1434626881859-194d67b2b86f'
];

async function run() {
  for (const id of ids) {
    try {
      const resp = await fetch('https://images.unsplash.com/photo-' + id + '?auto=format&w=10', { method: 'HEAD' });
      if (resp.status >= 400 && resp.status !== 403) {
        console.log("BROKEN:", id, resp.status);
      } else {
        console.log("OK:", id);
      }
    } catch(e) {
      console.log("ERR:", id, e.message);
    }
  }
}
run();
