/**
 * common.js
 * 全ページ共通モジュールの初期化と連携
 *
 * トップページ専用の機能（スライダー類など）は home.js 側 で初期化
 * 共通の UI モジュールのみを扱う。
 *
 */

import { setupHamburgerMenu } from './hamburger.js';

setupHamburgerMenu();