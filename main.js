import { PreloadScene } from './PreloadScene.js';
import { SceneTutorial } from './SceneTutorial.js';
import { SceneIntro } from './SceneIntro.js'; // ⬅️ Tambahkan ini
import { SceneGame } from './SceneGame.js';
import { SceneCredit } from './SceneCredit.js'; // ⬅️ Tambahkan ini

const config = {
    type: Phaser.AUTO,
    width: 1360,
    height: 600,
    scene: [PreloadScene, SceneTutorial, SceneIntro, SceneGame, SceneCredit], // ⬅️ Tambahkan SceneCredit
};

const game = new Phaser.Game(config);
