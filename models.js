const zoomPanel = document.querySelector('#zoom');
document.querySelectorAll('.model button').forEach(button=>{
 button.onclick=()=>{
 const source=button.querySelector('img'),image=zoomPanel.querySelector('img');
 image.src=source.src;
 image.alt=source.alt;
 zoomPanel.querySelector('.zoom-caption').textContent=button.nextElementSibling.textContent;
 zoomPanel.showModal();
 zoomPanel.querySelector('div').scrollLeft=0;
 };
});
zoomPanel.onclick=e=>{if(e.target===zoomPanel)zoomPanel.close()};
