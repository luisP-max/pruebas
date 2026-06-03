export const storage = {
    saveUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },
    getUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },
    removeUser() {
        localStorage.removeItem('currentUser');
    },
    startInactivityTimer() {
        let timeout;
        const reset = () => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                this.removeUser();
                alert("Sesión expirada por inactividad.");
                window.location.href = "index.html";
            }, 300000); // 5 minutos
        };
        reset();
        ['mousemove', 'keypress', 'click'].forEach(ev => 
            document.addEventListener(ev, reset)
        );
    }
};