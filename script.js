//wolrd
const world=document.getElementById("world");
let selectedBlock=null

//inv-blocks
const tree= document.getElementById("inv-tree");
const leaves= document.getElementById("inv-leaves");
const grass= document.getElementById("inv-grass");
const dirt= document.getElementById("inv-dirt");
const stone= document.getElementById("inv-stone");
const cobblestone= document.getElementById("inv-cobblestone");
const diamond= document.getElementById("inv-diamond");
const gold= document.getElementById("inv-gold");
const redstone = document.getElementById("inv-redstone");
const emerald = document.getElementById("inv-emerald");

 //count
const treeCount = tree.querySelector("span");
const leavesCount= leaves.querySelector("span");
const grassCount= grass.querySelector("span");
const dirtCount= dirt.querySelector("span");
const stoneCount= stone.querySelector("span");
const cobblestoneCount= cobblestone.querySelector("span");
const diamondCount= diamond.querySelector("span");
const goldCount= gold.querySelector("span");
const redstoneCount= redstone.querySelector("span");
const emeraldCount= emerald.querySelector("span");

const inventory={
    tree: 0,
    leaves: 0,
    dirt: 0,
    grass: 0,
    stone: 0,
    cobblestone: 0,
    diamond: 0,
    gold: 0,
    redstone: 0,
    emerald: 0,

}


//tools
let selectedTool=null;
const sword=document.getElementById("sword");
sword.addEventListener("click", function() {
    selectedTool = "sword";
    
});
const pickaxe=document.getElementById("pickaxe");
pickaxe.addEventListener("click", function() {

    selectedTool = "pickaxe";
    
});
const axe=document.getElementById("axe");
axe.addEventListener("click", function() {

    selectedTool = "axe";
  
});
const shovel=document.getElementById("shovel");
shovel.addEventListener("click", function() {

    selectedTool = "shovel";
    
});

//class

for(let row = 0; row < 15; row++ ){
    for(let col = 0; col < 15; col++){
        const tile=document.createElement("div");
        tile.classList.add("tile");
  
    
        if(row<5){

            tile.classList.add("sky");

            const rand=Math.random();
            if(rand>0.8){
                tile.classList.add("leaves")
            
            }else if (rand>0.6){
                tile.classList.add("tree")
            }

        }

         else if(row === 5){
            tile.classList.add("grass");
        }else if(row < 8){
            tile.classList.add("dirt");
        }
        
        else if(row < 11){
              const rand = Math.random();
             if(rand>0.4){
             tile.classList.add("stone")
             }
             else if (rand>0){
             tile.classList.add("cobblestone")
             }
             
        }else{
            const rand = Math.random();
            if(rand>0.8){
                tile.classList.add("diamond")
            }else if(rand>0.6){
                tile.classList.add("gold")
            }else if(rand>0.5){
                tile.classList.add("redstone")
            }else{
                tile.classList.add("emerald")
            }
            
        }
        
        world.appendChild(tile);
}
}

const invTree=document.getElementById("inv-tree");
invTree.addEventListener("click", function () {
    selectedBlock = "tree";
    selectedTool = null;
});

const invLeaves=document.getElementById("inv-leaves");
invLeaves.addEventListener("click", function () {
    selectedBlock = "leaves";
    selectedTool = null;
});

const invGrass=document.getElementById("inv-grass");
invGrass.addEventListener("click", function () {
    selectedBlock = "grass";
    selectedTool = null;
});

const invDirt=document.getElementById("inv-dirt");
invDirt.addEventListener("click", function () {
    selectedBlock = "dirt";
    selectedTool = null;
});

const invStone=document.getElementById("inv-stone");
invStone.addEventListener("click", function () {
    selectedBlock = "stone";
    selectedTool = null;
});

const invCobblestone=document.getElementById("inv-cobblestone");
invCobblestone.addEventListener("click", function () {
    selectedBlock = "cobblestone";
    selectedTool = null;
});

const invDiamond=document.getElementById("inv-diamond");
invDiamond.addEventListener("click", function () {
    selectedBlock = "diamond";
    selectedTool = null;
});

const invGold=document.getElementById("inv-gold");
invGold.addEventListener("click", function () {
    selectedBlock = "gold";
    selectedTool = null;
});

const invRedstone=document.getElementById("inv-redstone");
invRedstone.addEventListener("click", function () {
    selectedBlock = "redstone";
    selectedTool = null;
});

const invEmerald=document.getElementById("inv-emerald");
invEmerald.addEventListener("click", function () {
    selectedBlock = "emerald";
    selectedTool = null;
}); 




world.addEventListener("click", function(e){


    if (selectedTool) {
        removeTile(e.target);
        return;
    }

     if (selectedBlock) {
        placeTile(selectedBlock, e.target);
    }
 });
    function removeTile(tile) {

    if (tile.classList.contains("leaves")&& selectedTool ==="sword") {

        inventory.leaves++;
        leavesCount.textContent =inventory.leaves;

        tile.classList.remove("leaves");

    }
    else if (tile.classList.contains("tree") && selectedTool ==="axe") {

        inventory.tree++;
        treeCount.textContent =  inventory.tree;

        tile.classList.remove("tree");

    }
    else if (tile.classList.contains("grass") && selectedTool === "shovel") {

        inventory.grass++;
        grassCount.textContent = inventory.grass;

        tile.classList.remove("grass");

    }
    else if (tile.classList.contains("dirt")&& selectedTool === "shovel") {

        inventory.dirt++;
        dirtCount.textContent = inventory.dirt;

        tile.classList.remove("dirt");

    }
    else if (tile.classList.contains("stone") && selectedTool ==="pickaxe") {

       inventory.stone++;
        stoneCount.textContent = inventory.stone;

        tile.classList.remove("stone");

    }
    else if (tile.classList.contains("cobblestone") && selectedTool === "pickaxe") {

        inventory.cobblestone++;
        cobblestoneCount.textContent =  inventory.cobblestone;

        tile.classList.remove("cobblestone");

    }
    else if (tile.classList.contains("diamond") && selectedTool === "pickaxe") {

       inventory.diamond++;
        diamondCount.textContent =  inventory.diamond;

        tile.classList.remove("diamond");

    }
    else if (tile.classList.contains("gold") && selectedTool === "pickaxe") {

        inventory.gold++;
        goldCount.textContent = inventory.gold;

        tile.classList.remove("gold");

    }
    else if (tile.classList.contains("redstone") && selectedTool === "pickaxe") {

        inventory.redstone++;
        redstoneCount.textContent = inventory.redstone;

        tile.classList.remove("redstone");

    }
    else if (tile.classList.contains("emerald") && selectedTool === "pickaxe") {

        inventory.emerald++;
        emeraldCount.textContent =  inventory.emerald;

        tile.classList.remove("emerald");

    }


      }
    
 

function placeTile(type, tile){
    if(!type)return;

    if(inventory[type] > 0){
        tile.className= "tile";
        tile.classList.add(type);

       inventory[type]--;
       
        document.querySelector(`#inv-${type} span`).
        textContent=inventory[type];
    }
}









//else
const chest=document.getElementById("chest");
const bigbox=document.getElementById("bigbox");
chest.addEventListener("click", function(){
    if(bigbox.style.display === "none"){
        bigbox.style.display = "block";
    }
    else{
        bigbox.style.display = "none";
    }
});
const cont=document.getElementById("cont");
const start=document.getElementById("start");
start.addEventListener("click", function(){
if(cont.style.display === "none"){
    cont.style.display = "grid";
}
else{
    cont.style.display= "none";
}
})

const music = document.getElementById("bg-music");
const btn = document.getElementById("musicBtn");

btn.addEventListener("click", function() {
    music.volume = 0.4;
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
});