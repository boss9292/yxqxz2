/*:
 * @plugindesc 自创技能 — 独立DOM输入浮层（技能名采集）
 * @author AI
 * @help 提供 SkillNameInputOverlay.show(options) -> Promise<string>
 */

/* global Graphics */

(function(){
    'use strict';

    var Overlay = {
        _container: null,
        _input: null,
        _okBtn: null,
        _cancelBtn: null,
        _resolver: null,
        _rejecter: null,
        _active: false,
        _resizeHandler: null,

        show: function(options){
            options = options || {};
            var title = String(options.title || '输入名称');
            var placeholder = String(options.placeholder || '请输入…');
            var maxLength = Number(options.maxLength || 8);
            if (!isFinite(maxLength) || maxLength <= 0) maxLength = 8;
            var defaultValue = String(options.defaultValue || '');
            var x = options.x; // 可选像素坐标（相对于画布）
            var y = options.y;
            var width = options.width; // 画布坐标宽度
            var allowEmpty = !!options.allowEmpty;
            var requireConfirm = !!options.requireConfirm; // 是否需要“改写/确认创建”第二步确认
            var isDebug = !!window._customMartialDebugEnabled;

            // 幂等：已有则先隐藏
            if (this._active) this.hide();

            // 创建 DOM
            try {
                var scale = Graphics && Graphics._realScale ? Graphics._realScale : 1;
                var gameWidth = Graphics && Graphics._width ? Graphics._width : 816;
                var gameHeight = Graphics && Graphics._height ? Graphics._height : 624;

                var root = document.createElement('div');
                root.style.position = 'fixed';
                root.style.left = '0';
                root.style.top = '0';
                root.style.width = '100%';
                root.style.height = '100%';
                root.style.zIndex = '99999';
                root.style.display = 'flex';
                root.style.alignItems = 'center';
                root.style.justifyContent = 'center';
                root.style.background = 'rgba(0,0,0,0.35)';

                var panel = document.createElement('div');
                panel.style.position = 'absolute';
                panel.style.background = 'rgba(250, 241, 211, 0.98)';
                panel.style.border = '2px solid #222';
                panel.style.borderRadius = '8px';
                panel.style.boxShadow = '0 6px 16px rgba(0,0,0,0.35)';
                panel.style.padding = (14 * scale) + 'px';
                panel.style.fontFamily = 'GameFont, sans-serif';
                panel.style.color = '#111';

                var titleEl = document.createElement('div');
                titleEl.textContent = title;
                titleEl.style.fontSize = (20 * scale) + 'px';
                titleEl.style.marginBottom = (10 * scale) + 'px';

                var input = document.createElement('input');
                input.type = 'text';
                input.maxLength = maxLength;
                input.placeholder = placeholder;
                input.value = defaultValue.slice(0, maxLength);
                input.style.fontFamily = 'GameFont, sans-serif';
                input.style.fontSize = (18 * scale) + 'px';
                input.style.padding = (8 * scale) + 'px';
                input.style.border = '1px solid #333';
                input.style.borderRadius = '6px';
                input.style.width = ((width ? width : Math.min(420, gameWidth - 120)) * scale) + 'px';
                input.style.boxSizing = 'border-box';
                input.autocomplete = 'off';

                var btnRow = document.createElement('div');
                btnRow.style.display = 'flex';
                btnRow.style.gap = (10 * scale) + 'px';
                btnRow.style.marginTop = (10 * scale) + 'px';

                var okBtn = document.createElement('button');
                okBtn.textContent = '确定';
                okBtn.style.fontSize = (16 * scale) + 'px';
                okBtn.style.padding = (6 * scale) + 'px ' + (14 * scale) + 'px';

                var cancelBtn = document.createElement('button');
                cancelBtn.textContent = '取消';
                cancelBtn.style.fontSize = (16 * scale) + 'px';
                cancelBtn.style.padding = (6 * scale) + 'px ' + (14 * scale) + 'px';

                btnRow.appendChild(okBtn);
                btnRow.appendChild(cancelBtn);

                // 二次确认区域（默认隐藏）
                var confirmBox = document.createElement('div');
                confirmBox.style.display = 'none';
                confirmBox.style.marginTop = (12 * scale) + 'px';
                confirmBox.style.paddingTop = (10 * scale) + 'px';
                confirmBox.style.borderTop = '1px dashed #666';

                var preview = document.createElement('div');
                preview.style.fontSize = (16 * scale) + 'px';
                preview.style.marginBottom = (8 * scale) + 'px';

                var confirmRow = document.createElement('div');
                confirmRow.style.display = 'flex';
                confirmRow.style.gap = (10 * scale) + 'px';

                var rewriteBtn = document.createElement('button');
                rewriteBtn.textContent = '改写';
                rewriteBtn.style.fontSize = (16 * scale) + 'px';
                rewriteBtn.style.padding = (6 * scale) + 'px ' + (14 * scale) + 'px';

                var confirmBtn = document.createElement('button');
                confirmBtn.textContent = '确认创建';
                confirmBtn.style.fontSize = (16 * scale) + 'px';
                confirmBtn.style.padding = (6 * scale) + 'px ' + (14 * scale) + 'px';

                confirmRow.appendChild(rewriteBtn);
                confirmRow.appendChild(confirmBtn);
                confirmBox.appendChild(preview);
                confirmBox.appendChild(confirmRow);

                panel.appendChild(titleEl);
                panel.appendChild(input);
                panel.appendChild(btnRow);
                panel.appendChild(confirmBox);
                root.appendChild(panel);
                document.body.appendChild(root);

                // 定位：默认居中；如传 x/y，定位到画布相对像素
                var positionPanel = function(){
                    var s = Graphics && Graphics._realScale ? Graphics._realScale : 1;
                    if (x == null || y == null) {
                        panel.style.left = '50%';
                        panel.style.top = '50%';
                        panel.style.transform = 'translate(-50%, -50%)';
                    } else {
                        var left = x * s + (window.innerWidth - gameWidth * s) / 2;
                        var top = y * s + (window.innerHeight - gameHeight * s) / 2;
                        panel.style.left = left + 'px';
                        panel.style.top = top + 'px';
                        panel.style.transform = 'translate(0, 0)';
                    }
                };
                positionPanel();

                // 行为与事件
                var inConfirm = false;
                var submit = function(){
                    var v = String(input.value || '').trim();
                    if (!allowEmpty && v.length === 0) return;
                    if (requireConfirm && !inConfirm) {
                        // 进入确认态
                        inConfirm = true;
                        if (isDebug) console.log('[Overlay] enter confirm with value:', v);
                        preview.textContent = '你输入的武学名称为：' + v;
                        btnRow.style.display = 'none';
                        confirmBox.style.display = 'block';
                        return;
                    }
                    if (isDebug) console.log('[Overlay] confirm create with value:', v);
                    var resolver = Overlay._resolver; // 先缓存，再hide
                    Overlay.hide();
                    if (resolver) resolver(v);
                };
                var cancel = function(){
                    if (isDebug) console.log('[Overlay] cancel');
                    var resolver = Overlay._resolver;
                    Overlay.hide();
                    if (resolver) resolver('');
                };

                // 添加点击和触摸事件支持
                var addButtonEvents = function(btn, handler){
                    btn.addEventListener('click', handler);
                    btn.addEventListener('touchstart', function(e){
                        e.preventDefault();
                        e.stopPropagation();
                    });
                    btn.addEventListener('touchend', function(e){
                        e.preventDefault();
                        e.stopPropagation();
                        handler();
                    });
                };

                addButtonEvents(okBtn, submit);
                addButtonEvents(cancelBtn, cancel);
                addButtonEvents(rewriteBtn, function(){
                    inConfirm = false;
                    if (isDebug) console.log('[Overlay] rewrite');
                    confirmBox.style.display = 'none';
                    btnRow.style.display = 'flex';
                    setTimeout(function(){ try { input.focus(); input.select(); } catch(_){} }, 0);
                });
                addButtonEvents(confirmBtn, submit);
                root.addEventListener('click', function(e){
                    if (e.target === root) cancel();
                });
                input.addEventListener('keydown', function(e){
                    if (e.key === 'Enter') submit();
                    if (e.key === 'Escape') cancel();
                });

                setTimeout(function(){ try { input.focus(); input.select(); } catch(_){} }, 0);

                // 软键盘/窗口变化适配
                this._resizeHandler = function(){ positionPanel(); };
                window.addEventListener('resize', this._resizeHandler);

                // 记录句柄
                this._container = root;
                this._input = input;
                this._okBtn = okBtn;
                this._cancelBtn = cancelBtn;
                this._active = true;

                return new Promise(function(resolve, reject){
                    Overlay._resolver = resolve;
                    Overlay._rejecter = reject;
                });
            } catch (e) {
                try { this.hide(); } catch(_e){}
                // 抛给调用方做兜底（例如回退 Scene_Name）
                return Promise.reject(e);
            }
        },

        hide: function(){
            if (!this._active) return;
            try {
                if (this._resizeHandler) window.removeEventListener('resize', this._resizeHandler);
                this._resizeHandler = null;
                if (this._container && this._container.parentNode) this._container.parentNode.removeChild(this._container);
            } catch(_){}
            this._container = null;
            this._input = null;
            this._okBtn = null;
            this._cancelBtn = null;
            this._resolver = null;
            this._rejecter = null;
            this._active = false;
        }
    };

    // 轻量提示（toast）
    Overlay.toast = function(text, ms){
        try {
            var t = document.createElement('div');
            t.textContent = String(text || '');
            t.style.position = 'fixed';
            t.style.left = '50%';
            t.style.top = '12%';
            t.style.transform = 'translate(-50%, 0)';
            t.style.padding = '10px 14px';
            t.style.background = 'rgba(0,0,0,0.7)';
            t.style.color = '#fff';
            t.style.fontFamily = 'GameFont, sans-serif';
            t.style.fontSize = '16px';
            t.style.borderRadius = '6px';
            t.style.zIndex = '99999';
            t.style.pointerEvents = 'none';
            document.body.appendChild(t);
            setTimeout(function(){ try { if (t.parentNode) t.parentNode.removeChild(t); } catch(_){} }, Math.max(600, ms||1500));
        } catch(_){}
    };

    window.SkillNameInputOverlay = Overlay;
})();


