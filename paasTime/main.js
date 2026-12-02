//canvas
const OBJ_MAIN = {
    INIT(){
        //criando
        this.CNV = document.createElement("canvas")
        //styling
        this.CNV.style.border="solid black 10px"
        // size in css
        this.CNV.style.width="1024px"
        this.CNV.style.height="720px"
        //size in render
        this.CNV.width="1024"
        this.CNV.height="720"
        //Add
        document.body.appendChild(this.CNV)
        //CTX
        this.CTX = this.CNV.getContext("2d")
        console.log(this.CNV)
    }
}
OBJ_MAIN.INIT()
CTX = OBJ_MAIN.CTX

//suavizar imgs
CTX.imageSmoothingEnabled = false;
CTX.imageSmoothingQuality = 'high';

//off menu nvag
OBJ_MAIN.CNV.addEventListener("contextmenu", (event) => {
    event.preventDefault()
})


//functions
function click(obj, func=()=>{}){
    if(controls.mouse.button==1){
        if(
        controls.mouse.x>obj.x && controls.mouse.y>obj.y && 
        controls.mouse.x<(obj.x+obj.width) && controls.mouse.y<(obj.y+obj.height)
        ){
            func.call()
        }
    }
}

function load_images(obj){
        for(let num=0; num<obj.image.num_sprites; num++){
            //add img existing
            render.images[0]++
            console.log("carregando"+obj.image.path+num+"-"+obj.image.name)
            //create new img
            let img = new Image()
                        //path + nmr img + nome
            img.src=`${obj.image.path+num}-${obj.image.name}`

            //img laod?
            img.onload = () => {
                obj.image.load.push(img)
                //add img load
                setTimeout(()=>{
                    render.images[1]++
                    console.log(obj.image.name+" load")
                }, 100)
            }
        }
}

let controls = {
    mouse: {
        x: 0,
        y: 0,
        width: 32,
        height: 32,
        image: {    
            path: "./assets/",
            name: "mouse.png",
            num_sprites: 1,
            load: [],
        },
        animation: {
            frame: 0,
        },
        draw(){
            OBJ_MAIN.CNV.addEventListener("mousemove",(event)=>{    
                this.x=event.clientX-this.width
                this.y=event.clientY-this.height
            })
            OBJ_MAIN.CNV.addEventListener("mousedown",(event)=>{
                this.button = event.buttons
            })
            OBJ_MAIN.CNV.addEventListener("mouseup", ()=>{
                this.button = undefined
            })
            //imagens
            load_images(this)
        },
        update(){
            CTX.drawImage(this.image.load[this.animation.frame], this.x, this.y, this.width, this.height)
        }
    },
    keyboard: {
        keys: [],
        draw(){
            console.log(8888)
            document.addEventListener("keydown",(event)=>{
                console.log("add-"+event.keyCode)
                if(!this.keys.includes(event.keyCode)){
                    this.keys.push(event.keyCode)
                }
                //console.log(this.keys)
            })
            document.addEventListener("keyup", (event)=>{
                if(this.keys.includes(event.keyCode)){
                    this.keys.splice(this.keys.indexOf(event.keyCode),1)
                }
                //console.log(this.keys)

            })
        },
        update(){

        }
    }
}
//scanes
let menu_backgorund = {
    x: 0,
    y: 0,
    width: OBJ_MAIN.CNV.width,
    height: OBJ_MAIN.CNV.height,
    img_src: "./assets/menu/background.png",
    draw(){
        //add img existing
        render.images[1]++
        this.img_obj = new Image()
        this.img_obj.src=this.img_src
        this.img_obj.onload = () =>{
            //add +1 img load
            render.images[0]++
            CTX.drawImage(this.img_obj, this.x, this.y, this.width, this.height)
        }
    },
    update(){
        CTX.drawImage(this.img_obj, this.x, this.y, this.width, this.height)
    }
}
let menu_bt_play = {
    x: 0,
    y: 150,
    width: 600,
    height: 117,
    rotate: 0,
    image: {
        path: "./assets/menu/ui/bt_play/",
        name: "bt-jogar.png",
        num_sprites: 1,
        load: [],
    },
    animation: {
        frame: 0,
    },
    draw(){
        //cretes images
        load_images(this)   
    },
    update(){
        //click acition
        click(this, ()=>{
            render.scane.change(GAME)
        })
        CTX.save()
        CTX.translate(this.x+(this.width/2), (this.y+this.height/2))
        CTX.rotate(this.rotate * Math.PI/180)
        this.x=(OBJ_MAIN.CNV.width/2)-this.width/2
        //console.log(this.image)
        CTX.drawImage(this.image.load[this.animation.frame], -this.width/2, -this.height/2 , this.width, this.height)
        CTX.restore()
        //CTX.fillRect(this.x, this.y, this.width, this.height)
         //console.log(88)
    }

}
const MENU = {
    temp: [0,0],
    animation:{
        default:{
            execute: true,
            wait: 1,
            frame: 0,
            play(){
                if(this.execute){
                    setTimeout(()=>{
                        this.frame++    
                        this.execute=true
                    },this.wait*1000)
                    this.execute=false
                }
            },
        }
    },
    draw(){
        menu_backgorund.draw()
        menu_bt_play.draw()
    },
    update(){
        menu_backgorund.update()
        menu_bt_play.update()
        this.animation.default.play()
    }
}

//game
const map = {
    matrix: [
        0,0,0,0,0,0,0,0,0,0,
        0,0,0,1,0,0,0,0,0,0,
        0,0,0,0,0,0,1,0,0,0,
        0,0,0,0,0,0,0,0,0,0,
        0,0,0,0,0,0,0,0,0,0,
    ],
    colunm: 10,
    line: 5,
    draw(){
        //criar square
        class Square{
            constructor(x, y, width, height, id){
                //obj square 
                    let obj = {
                        x:x,
                        y:y,
                        width:width,
                        height:height,
                        id: id,
                        draw(){
                            CTX.fillStyle="red"
                            CTX.fillRect(this.x, this.y, this.width, this.height)
                            this.color = {
                                border: "black",
                                square: "white",
                                text: "white"
                            }
                            this.map_position = map.matrix[this.id-1]
                        },
                        update(){
                            //const color = (x) => {return Math.floor(Math.random(1) * (x+1))}
                            
                            if(this.map_position==0){

                            }if(this.map_position==1){
                                this.color.square="black"
                            }
                            CTX.fillStyle=this.color.square
                            CTX.fillRect(this.x, this.y, this.width, this.height)

                            CTX.strokeStyle=this.color.border
                            CTX.strokeRect(this.x, this.y, this.width, this.height)

                            //CTX.fillStyle=this.color.text
                            //CTX.font="30px sans-serif"
                            //CTX.fillText(this.id, this.x+this.width/2, (this.y+this.width/1.5))
                        }
                    }
                    return obj
            }
        }
        //set matrix
        this.squares = []
        //para cada iten da matrix
        for(let num=1; num<(this.colunm*this.line)+1;num++){
            //var static
            if(num==1){
                var temp_colunm_cont = 0
                var temp_line_cont = 0
                console.log("init var temp cont"+`l${temp_colunm_cont} ln${temp_line_cont}`)   
            }
            //size and position
            width = (OBJ_MAIN.CNV.width/this.colunm)
            height = (OBJ_MAIN.CNV.height/this.line)

            x = temp_colunm_cont*width
            y = height*temp_line_cont

            //draw
            this.squares.push(new Square(x, y, width, height, num))
            this.squares[num-1].draw()
            temp_colunm_cont++

            //mudar para linha de baixo
            if(num==this.colunm*(temp_line_cont+1)){
                //console.log(`(${temp_line_cont}º) linha`)
                temp_line_cont++
                temp_colunm_cont = 0
            }
        }
    },
    update(){
        this.squares.forEach((elemento, position, lista)=>{
            elemento.update()
        })
        
    }
}
const player = {
    x: 100,
    y: 100,
    width: 100,
    height: 100,
    volocity: 6,
    image: {
        path: "./assets/game/",
        name: "vini.png",
        num_sprites: 1,
        load: [],
    },
    draw(){
        console.log(22)
        load_images(this)
    },
    update(){
        //movement
        
        if(controls.keyboard.keys.includes(68)){
            this.x+=this.volocity
        }
        if(controls.keyboard.keys.includes(65)){
            this.x-=this.volocity
        }

        if(controls.keyboard.keys.includes(87)){
            this.y-=this.volocity
        }
        if(controls.keyboard.keys.includes(83)){
            this.y+=this.volocity
        }


        CTX.drawImage(this.image.load[0], this.x, this.y, this.width, this.height)
    }
}
const GAME = {
    draw(){
        map.draw()
        player.draw()
    },
    update(){
        map.update()
        player.update()
    }
}
//render
let render = {
    //  existg load
    images: [0,0],
    scane: {
        now: MENU,
        change(scane){
            this.now=scane
            this.draw()
        },
        draw(){
            controls.mouse.draw()
            controls.keyboard.draw()
            this.now.draw()
        },
        update(){
            function loop(){
                //limpar
                CTX.clearRect(0,0, OBJ_MAIN.CNV.width, OBJ_MAIN.CNV.height)
                //loop scane
                    //exitente <         carregandas
                //console.log("comp"+render.images)
                if(render.images[0] == render.images[1] && render.images[0] != 0){
                    //console.log("img load "+render.images)
                    render.scane.now.update()
                    controls.mouse.update()
                }else{
                    //console.log("load img "+render.images)
                }
                requestAnimationFrame(loop)
            }
            loop()
        },
    }
}
render.scane.draw()
render.scane.update()