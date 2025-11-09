function footer_resize(){
    console.log('resize');
    const formToHide = document.querySelector('.footer__logo');
    const footerUni = document.querySelector('.footer__uni');
    const footerIntro = footerUni.closest('.footer__intro');
    const footerUniIpad = document.querySelector('.footer__uni--ipad');
    if(window.innerWidth <= 1280 && window.innerWidth >= 930){
        footerUniIpad.classList.add('hidden');
        footerUni.classList.remove('hidden');
        console.log('hidden');
        formToHide.classList.add('hidden');
        if (footerIntro) {
            const elementsToHide = Array.from(footerIntro.children).filter(child => 
                !child.classList.contains('footer__uni')
            );
            elementsToHide.forEach(element => {
                element.classList.remove('hidden');
            });
        }
    }else if(window.innerWidth <= 930){
        footerUni.classList.add('hidden');
        footerUniIpad.classList.remove('hidden');
    }else{
        footerUniIpad.classList.add('hidden');
        footerUni.classList.remove('hidden');
        formToHide.classList.remove('hidden');
        if (footerIntro) {
            const elementsToHide = Array.from(footerIntro.children).filter(child => 
                !child.classList.contains('footer__uni')
            );
            elementsToHide.forEach(element => {
                element.classList.add('hidden');
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () =>{
    footer_resize();
    window.addEventListener('resize', () => {
        footer_resize();
    });
    
})