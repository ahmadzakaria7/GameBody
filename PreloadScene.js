export class PreloadScene extends Phaser.Scene {
    constructor() {
        super('PreloadScene');
    }

    preload() {
        // Asset gambar
        this.load.image('background', 'aset/background.jpg');
        this.load.image('playButton', 'aset/play.png');
        this.load.image('titlegame', 'aset/judul.png');
        this.load.image('newBackground', 'aset/bg2.jpg');
        this.load.image('start', 'aset/start.png');
        this.load.image('benar', 'aset/tombol-benar.png');
        this.load.image('salah', 'aset/tombol-salah.png');
        this.load.image('textgame_over', 'aset/game_over.png');
        this.load.image('restart', 'aset/restart.png');
        this.load.image('textfinish', 'aset/finis.png');

        // Sound
        this.load.audio('true', 'aset/true.mp3');
        this.load.audio('false', 'aset/false.mp3');
        this.load.audio('soundMenu', 'aset/sound1.mp3');
        this.load.audio('soundMenu', 'aset/lambung.mp3');

        // Gambar organ tubuh dan jawaban (loop untuk ringkas kode)
        for (let i = 1; i <= 19; i++) {
            this.load.image(`organ${i}`, `aset/${this.getOrganName(i)}.png`);
            this.load.image(`jawaban${i}`, `aset/text_${this.getOrganName(i)}.png`);
        }
    }

    create() {
        this.scene.start('SceneTutorial');
    }

    getOrganName(i) {
        const names = ['lambung', 'usus', 'ginjal', 'jantung', 'otak', 'paru_paru', 'tulang', 'jari', 'tangan', 'kumis', 'rambut', 'lidah', 'gigi', 'kaki', 'telinga', 'mata', 'saluran_tenggorokan', 'mulut', 'hidung'];
        return names[i - 1];
    }
}
