class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;
        
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'
    }

    create() {

        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")
        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        
        my.sprite.leftArm = this.add.sprite(this.bodyX - 100, this.bodyY, "monsterParts", "arm_redD.png");
        my.sprite.rightArm = this.add.sprite(this.bodyX + 100, this.bodyY, "monsterParts", "arm_redD.png");
        my.sprite.leftArm.flipX = true;

        my.sprite.leftLeg = this.add.sprite(this.bodyX + 60, this.bodyY + 120, "monsterParts", "leg_yellowD.png");
        my.sprite.rightLeg = this.add.sprite(this.bodyX - 60, this.bodyY + 120, "monsterParts", "leg_yellowD.png");
        my.sprite.rightLeg.flipX = true;

        my.sprite.accessory1 = this.add.sprite(this.bodyX + 60, this.bodyY - 100, "monsterParts", "detail_blue_eye.png");
        my.sprite.accessory2 = this.add.sprite(this.bodyX - 60, this.bodyY - 100, "monsterParts", "detail_blue_eye.png");
        my.sprite.accessory2.flipX = true;

        my.sprite.eye = this.add.sprite(this.bodyX, this.bodyY - 30, "monsterParts", "eye_dead.png");
        my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 15, "monsterParts", "mouth_closed_happy.png");
        my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 15, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.fangs.visible = false;

        this.sKey.on('down', () => {
            my.sprite.fangs.visible = false;
            my.sprite.smile.visible = true;
        })

        this.fKey.on('down', () => {
            my.sprite.fangs.visible = true;
            my.sprite.smile.visible = false;
        })
    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        if (this.aKey.isDown) {
            this.bodyX -= 1;
        }
        if (this.dKey.isDown) {
            this.bodyX += 1;
        }
       
        my.sprite.body.x = this.bodyX;
        
        my.sprite.leftArm.x = this.bodyX - 100;
        my.sprite.rightArm.x = this.bodyX + 100;

        my.sprite.leftLeg.x = this.bodyX + 60;
        my.sprite.rightLeg.x = this.bodyX - 60;

        my.sprite.accessory1.x = this.bodyX + 60;
        my.sprite.accessory2.x = this.bodyX - 60;

        my.sprite.eye.x = this.bodyX;
        my.sprite.smile.x = this.bodyX;
        my.sprite.fangs.x = this.bodyX;

    }

}