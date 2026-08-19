import fs from 'fs';
import path from 'path';

const srcDir = 'C:\\Users\\Admin\\.gemini\\antigravity-ide\\brain\\99df71f0-882b-4959-bf9e-cc09ee0ac8d2';
const destDir = 'C:\\Users\\Admin\\.gemini\\antigravity-ide\\scratch\\ava-green-portfolio\\public\\images';

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const map = {
  'hero_ava_desk_1787027758038.jpg': 'hero-ava.jpg',
  'about_ava_portrait_1787027777754.jpg': 'about-ava.jpg',
  'salt_stone_branding_1787028083256.jpg': 'salt-stone.jpg',
  'blossom_studio_website_1787028103677.jpg': 'blossom-studio.jpg',
  'natura_skincare_branding_1787028153098.jpg': 'natura-skincare.jpg',
  'calm_space_website_1787028636158.jpg': 'calm-space.jpg',
  'sarah_johnson_avatar_1787028717131.jpg': 'sarah-johnson.jpg',
  'cta_desk_decor_1787028745074.jpg': 'cta-desk.jpg',
  // Ayurvedic additions
  'ayurvedic_kumkumadi_oil_1787030436374.jpg': 'kumkumadi-oil.jpg',
  'ayurvedic_ashwagandha_elixir_1787030484064.jpg': 'ashwagandha-elixir.jpg',
  'ayurvedic_herbal_tea_1787030630504.jpg': 'ayurvedic-tea.jpg',
  'ayurvedic_kansa_wand_1787030664186.jpg': 'kansa-wand.jpg',
  'ayurvedic_sandalwood_mist_1787031136668.jpg': 'sandalwood-mist.jpg'
};

for (const [src, dest] of Object.entries(map)) {
  const srcPath = path.join(srcDir, src);
  const destPath = path.join(destDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${src} -> ${dest}`);
  } else {
    console.warn(`Source file not found: ${srcPath}`);
  }
}
console.log('All Ayurvedic and portfolio assets copied successfully!');
