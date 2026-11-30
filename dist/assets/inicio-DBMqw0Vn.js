import{C as e,f as t,g as n,i as r,n as i,p as a,r as o,s,t as c,u as l,x as u,y as d}from"./firebase-Ci76xUrI.js";e((()=>{o(),n(),r();var e=document.getElementById(`botonesInvitado`),f=document.getElementById(`botonesUsuario`),p=document.getElementById(`nombreUsuario`),m=document.getElementById(`rolUsuario`),h=document.getElementById(`botonAdmin`),g=document.getElementById(`cerrarSesion`),_=document.getElementById(`listaProductos`);d(c,async t=>{if(h.hidden=!0,m.textContent=``,m.classList.remove(`rol-admin`),t){e.hidden=!0,f.hidden=!1,p.textContent=`Hola, `+(t.displayName||`Gamer`),m.textContent=`Verificando rol...`;try{let e=a(i,`administradores`,t.uid),n=await s(e);if(c.currentUser?.uid!==t.uid)return;n.exists()?(m.textContent=`Administrador`,m.classList.add(`rol-admin`),h.hidden=!1):(m.textContent=`Cliente`,h.hidden=!0)}catch(e){if(console.error(e),c.currentUser?.uid!==t.uid)return;m.textContent=`Rol no verificado`,h.hidden=!0}}else e.hidden=!1,f.hidden=!0,p.textContent=``,m.textContent=``}),g.addEventListener(`click`,async()=>{try{await u(c),window.location.href=`index.html`}catch(e){console.error(e),alert(`No se pudo cerrar la sesión.`)}});function v(){let e=t(i,`productos`);l(e,e=>{_.innerHTML=``,e.empty?_.textContent=`No hay productos disponibles.`:e.forEach(e=>{let t=e.data(),n=document.createElement(`article`);n.className=`product-card`,n.innerHTML=`

                <div class="product-image">

                    <span class="product-tag">
                        DISPONIBLE
                    </span>

                    <img alt="" loading="lazy">

                </div>

                <div class="product-info">

                    <span class="product-category"></span>

                    <h3></h3>

                    <p></p>

                    <div class="product-bottom">

                        <strong></strong>

                        <a href="#" class="ver-producto">
                            Ver producto
                        </a>

                    </div>

                </div>

            `;let r=n.querySelector(`img`);r.src=t.imagen,r.alt=t.nombre,n.querySelector(`.product-category`).textContent=t.categoria,n.querySelector(`h3`).textContent=t.nombre,n.querySelector(`p`).textContent=t.descripcion,n.querySelector(`strong`).textContent=`$`+Number(t.precio).toLocaleString(`es-CO`),n.querySelector(`.ver-producto`).addEventListener(`click`,e=>{e.preventDefault(),alert(t.nombre+`

`+t.descripcion+`

Precio: $`+Number(t.precio).toLocaleString(`es-CO`))}),_.appendChild(n)})},e=>{console.error(e),_.textContent=`No se pudieron cargar los productos.`})}v()}))();