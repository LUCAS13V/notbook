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

let controls = {
    mouse: {
        x: 0,
        y: 0,
        width: 32,
        height: 32,
        img_src: [],
        img_obj: [],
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
            num_sprites=1
            for(let num=0; num<num_sprites; num++){
                let path="./assets/"
                let arq="mouse.png"
                let img=new Image()
                img.src = path+arq
                render.images[0]++
                img.onload = () =>{
                    OBJ_MAIN.CNV.style.cursor="none"
                    this.img_src.push(path+arq)
                    this.img_obj.push(img)
                    console.log(img)
                    render.images[1]++
                }
            }
        },
        update(){
            CTX.drawImage(this.img_obj[this.animation.frame], this.x, this.y, this.width, this.height)
        }
    }
}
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
            console.log("imgload")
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
    img_src: [],
    img_obj: [],
    animation: {
        frame: 0,
    },
    draw(){
        console.log
                (OBJ_MAIN.CNV.width)
        console.log(this.x)
        //cretes images
        let num_sprites = 2
        for(let n=0; n<num_sprites; n++){
            //the way file
            let path = "./assets/menu/ui/bt_play/"
            let arq = `bt-jogar${n+1}.png`
            //add img existing
            render.images[0]++
            //create new img
            this.img_src.push(path+arq)
            let img = new Image()
            img.src=path+arq
            //img laod?
            img.onload = () => {
                this.img_obj.push(img)
                //add img load
                render.images[1]++
                CTX.drawImage(this.img_obj[0], this.x=(OBJ_MAIN.CNV.width/2)-this.width/2, this.y, this.width, this.height)
            }
        }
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
        CTX.drawImage(this.img_obj[this.animation.frame], -this.width/2, -this.height/2 , this.width, this.height)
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
        0,0,0,0,0,0,0,0,0,0,
        0,0,0,0,0,0,0,0,0,0,
        0,0,0,0,0,0,0,0,0,0,
        0,0,0,0,0,0,0,0,0,0,
    ],
    colunm: 10,
    line: 5,
    draw(){
        console.log(888)
        //criar square
        class Square{
            constructor(x, y, width, height, id){
                    let obj = {
                        x:x,
                        y:y,
                        width:width,
                        height:height,
                        id: id,
                        draw(){
                            CTX.fillStyle="red"
                            CTX.fillRect(this.x, this.y, this.width, this.height)
                            console.log()
                        },
                        update(){
                            const color = (x) => {return Math.floor(Math.random(1) * (x+1))}
                            //console.log(color(10))
                            CTX.fillStyle=`rgb()`
                            CTX.strokeRect(this.x, this.y, this.width, this.height)
                            CTX.fillStyle="black"
                            CTX.font="30px sans-serif"
                            CTX.fillText(this.id, this.x+this.width/2, (this.y+this.width/1.5))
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
            this.squares.push(new Square(temp_colunm_cont*width, y, width, height, num))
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
        console.log(this.squares)
        
    }
}


const GAME = {
    draw(){
        console.log(99)
        map.draw()
    },
    update(){
        map.update()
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
            this.now.draw()
        },
        update(){
            function loop(){
                //limpar
                CTX.clearRect(0,0, OBJ_MAIN.CNV.width, OBJ_MAIN.CNV.height)
                //loop scane
                if(render.images[0] <= render.images[1]){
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