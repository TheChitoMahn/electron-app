const information = document.getElementById('info');
information.innerText = `This App is using: \n1. Node.js version: ${window.versions.node()}\n2. Chrome version: ${window.versions.chrome()}\n3. Electron version: ${window.versions.electron()}`;

const func = async () => {
    const response = await window.versions.ping();
    console.log(response); // prints "pong"
}
func();