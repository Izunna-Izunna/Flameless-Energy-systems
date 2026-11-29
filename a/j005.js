
!function(i){"use strict";"function"==typeof define&&define.amd?define(["jquery"],i):"undefined"!=typeof exports?module.exports=i(require("jquery")):i(jQuery)}(function(i){"use strict";var e=window.Slick||{};(e=function(){var e=0;return function(t,o){var s,n=this;n.defaults={accessibility:!0,adaptiveHeight:!1,appendArrows:i(t),appendDots:i(t),arrows:!0,asNavFor:null,prevArrow:'<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',nextArrow:'<button class="slick-next" aria-label="Next" type="button">Next</button>',autoplay:!1,autoplaySpeed:3e3,centerMode:!1,centerPadding:"50px",cssEase:"ease",customPaging:function(e,t){return i('<button type="button" />').text(t+1)},dots:!1,dotsClass:"slick-dots",draggable:!0,easing:"linear",edgeFriction:.35,fade:!1,focusOnSelect:!1,focusOnChange:!1,infinite:!0,initialSlide:0,lazyLoad:"ondemand",mobileFirst:!1,pauseOnHover:!0,pauseOnFocus:!0,pauseOnDotsHover:!1,respondTo:"window",responsive:null,rows:1,rtl:!1,slide:"",slidesPerRow:1,slidesToShow:1,slidesToScroll:1,speed:500,swipe:!0,swipeToSlide:!1,touchMove:!0,touchThreshold:5,useCSS:!0,useTransform:!0,variableWidth:!1,vertical:!1,verticalSwiping:!1,waitForAnimate:!0,zIndex:1e3},n.initials={animating:!1,dragging:!1,autoPlayTimer:null,currentDirection:0,currentLeft:null,currentSlide:0,direction:1,$dots:null,listWidth:null,listHeight:null,loadIndex:0,$nextArrow:null,$prevArrow:null,scrolling:!1,slideCount:null,slideWidth:null,$slideTrack:null,$slides:null,sliding:!1,slideOffset:0,swipeLeft:null,swiping:!1,$list:null,touchObject:{},transformsEnabled:!1,unslicked:!1},i.extend(n,n.initials),n.activeBreakpoint=null,n.animType=null,n.animProp=null,n.breakpoints=[],n.breakpointSettings=[],n.cssTransitions=!1,n.focussed=!1,n.interrupted=!1,n.hidden="hidden",n.paused=!0,n.positionProp=null,n.respondTo=null,n.rowCount=1,n.shouldClick=!0,n.$slider=i(t),n.$slidesCache=null,n.transformType=null,n.transitionType=null,n.visibilityChange="visibilitychange",n.windowWidth=0,n.windowTimer=null,s=i(t).data("slick")||{},n.options=i.extend({},n.defaults,o,s),n.currentSlide=n.options.initialSlide,n.originalSettings=n.options,void 0!==document.mozHidden?(n.hidden="mozHidden",n.visibilityChange="mozvisibilitychange"):void 0!==document.webkitHidden&&(n.hidden="webkitHidden",n.visibilityChange="webkitvisibilitychange"),n.autoPlay=i.proxy(n.autoPlay,n),n.autoPlayClear=i.proxy(n.autoPlayClear,n),n.autoPlayIterator=i.proxy(n.autoPlayIterator,n),n.changeSlide=i.proxy(n.changeSlide,n),n.clickHandler=i.proxy(n.clickHandler,n),n.selectHandler=i.proxy(n.selectHandler,n),n.setPosition=i.proxy(n.setPosition,n),n.swipeHandler=i.proxy(n.swipeHandler,n),n.dragHandler=i.proxy(n.dragHandler,n),n.keyHandler=i.proxy(n.keyHandler,n),n.instanceUid=e++,n.htmlExpr=/^(?:\s*(<[\w\W]+>)[^>]*)$/,n.registerBreakpoints(),n.init(!0)}}()).prototype.activateADA=function(){this.$slideTrack.find(".slick-active").attr({"aria-hidden":"false"}).find("a, input, button, select").attr({tabindex:"0"})},e.prototype.addSlide=e.prototype.slickAdd=function(e,t,o){var s=this;if("boolean"==typeof t)o=t,t=null;else if(t<0||t>=s.slideCount)return!1;s.unload(),"number"==typeof t?0===t&&0===s.$slides.length?i(e).appendTo(s.$slideTrack):o?i(e).insertBefore(s.$slides.eq(t)):i(e).insertAfter(s.$slides.eq(t)):!0===o?i(e).prependTo(s.$slideTrack):i(e).appendTo(s.$slideTrack),s.$slides=s.$slideTrack.children(this.options.slide),s.$slideTrack.children(this.options.slide).detach(),s.$slideTrack.append(s.$slides),s.$slides.each(function(e,t){i(t).attr("data-slick-index",e)}),s.$slidesCache=s.$slides,s.reinit()},e.prototype.animateHeight=function(){var i=this;if(1===i.options.slidesToShow&&!0===i.options.adaptiveHeight&&!1===i.options.vertical){var e=i.$slides.eq(i.currentSlide).outerHeight(!0);i.$list.animate({height:e},i.options.speed)}},e.prototype.animateSlide=function(e,t){var o={},s=this;s.animateHeight(),!0===s.options.rtl&&!1===s.options.vertical&&(e=-e),!1===s.transformsEnabled?!1===s.options.vertical?s.$slideTrack.animate({left:e},s.options.speed,s.options.easing,t):s.$slideTrack.animate({top:e},s.options.speed,s.options.easing,t):!1===s.cssTransitions?(!0===s.options.rtl&&(s.currentLeft=-s.currentLeft),i({animStart:s.currentLeft}).animate({animStart:e},{duration:s.options.speed,easing:s.options.easing,step:function(i){i=Math.ceil(i),!1===s.options.vertical?(o[s.animType]="translate("+i+"px, 0px)",s.$slideTrack.css(o)):(o[s.animType]="translate(0px,"+i+"px)",s.$slideTrack.css(o))},complete:function(){t&&t.call()}})):(s.applyTransition(),e=Math.ceil(e),!1===s.options.vertical?o[s.animType]="translate3d("+e+"px, 0px, 0px)":o[s.animType]="translate3d(0px,"+e+"px, 0px)",s.$slideTrack.css(o),t&&setTimeout(function(){s.disableTransition(),t.call()},s.options.speed))},e.prototype.getNavTarget=function(){var e=this,t=e.options.asNavFor;return t&&null!==t&&(t=i(t).not(e.$slider)),t},e.prototype.asNavFor=function(e){var t=this.getNavTarget();null!==t&&"object"==typeof t&&t.each(function(){var t=i(this).slick("getSlick");t.unslicked||t.slideHandler(e,!0)})},e.prototype.applyTransition=function(i){var e=this,t={};!1===e.options.fade?t[e.transitionType]=e.transformType+" "+e.options.speed+"ms "+e.options.cssEase:t[e.transitionType]="opacity "+e.options.speed+"ms "+e.options.cssEase,!1===e.options.fade?e.$slideTrack.css(t):e.$slides.eq(i).css(t)},e.prototype.autoPlay=function(){var i=this;i.autoPlayClear(),i.slideCount>i.options.slidesToShow&&(i.autoPlayTimer=setInterval(i.autoPlayIterator,i.options.autoplaySpeed))},e.prototype.autoPlayClear=function(){var i=this;i.autoPlayTimer&&clearInterval(i.autoPlayTimer)},e.prototype.autoPlayIterator=function(){var i=this,e=i.currentSlide+i.options.slidesToScroll;i.paused||i.interrupted||i.focussed||(!1===i.options.infinite&&(1===i.direction&&i.currentSlide+1===i.slideCount-1?i.direction=0:0===i.direction&&(e=i.currentSlide-i.options.slidesToScroll,i.currentSlide-1==0&&(i.direction=1))),i.slideHandler(e))},e.prototype.buildArrows=function(){var e=this;!0===e.options.arrows&&(e.$prevArrow=i(e.options.prevArrow).addClass("slick-arrow"),e.$nextArrow=i(e.options.nextArrow).addClass("slick-arrow"),e.slideCount>e.options.slidesToShow?(e.$prevArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"),e.$nextArrow.removeClass("slick-hidden").removeAttr("aria-hidden tabindex"),e.htmlExpr.test(e.options.prevArrow)&&e.$prevArrow.prependTo(e.options.appendArrows),e.htmlExpr.test(e.options.nextArrow)&&e.$nextArrow.appendTo(e.options.appendArrows),!0!==e.options.infinite&&e.$prevArrow.addClass("slick-disabled").attr("aria-disabled","true")):e.$prevArrow.add(e.$nextArrow).addClass("slick-hidden").attr({"aria-disabled":"true",tabindex:"-1"}))},e.prototype.buildDots=function(){var e,t,o=this;if(!0===o.options.dots){for(o.$slider.addClass("slick-dotted"),t=i("<ul />").addClass(o.options.dotsClass),e=0;e<=o.getDotCount();e+=1)t.append(i("<li />").append(o.options.customPaging.call(this,o,e)));o.$dots=t.appendTo(o.options.appendDots),o.$dots.find("li").first().addClass("slick-active")}},e.prototype.buildOut=function(){var e=this;e.$slides=e.$slider.children(e.options.slide+":not(.slick-cloned)").addClass("slick-slide"),e.slideCount=e.$slides.length,e.$slides.each(function(e,t){i(t).attr("data-slick-index",e).data("originalStyling",i(t).attr("style")||"")}),e.$slider.addClass("slick-slider"),e.$slideTrack=0===e.slideCount?i('<div class="slick-track"/>').appendTo(e.$slider):e.$slides.wrapAll('<div class="slick-track"/>').parent(),e.$list=e.$slideTrack.wrap('<div class="slick-list"/>').parent(),e.$slideTrack.css("opacity",0),!0!==e.options.centerMode&&!0!==e.options.swipeToSlide||(e.options.slidesToScroll=1),i("img[data-lazy]",e.$slider).not("[src]").addClass("slick-loading"),e.setupInfinite(),e.buildArrows(),e.buildDots(),e.updateDots(),e.setSlideClasses("number"==typeof e.currentSlide?e.currentSlide:0),!0===e.options.draggable&&e.$list.addClass("draggable")},e.prototype.buildRows=function(){var i,e,t,o,s,n,r,l=this;if(o=document.createDocumentFragment(),n=l.$slider.children(),l.options.rows>1){for(r=l.options.slidesPerRow*l.options.rows,s=Math.ceil(n.length/r),i=0;i<s;i++){var d=document.createElement("div");for(e=0;e<l.options.rows;e++){var a=document.createElement("div");for(t=0;t<l.options.slidesPerRow;t++){var c=i*r+(e*l.options.slidesPerRow+t);n.get(c)&&a.appendChild(n.get(c))}d.appendChild(a)}o.appendChild(d)}l.$slider.empty().append(o),l.$slider.children().children().children().css({width:100/l.options.slidesPerRow+"%",display:"inline-block"})}},e.prototype.checkResponsive=function(e,t){var o,s,n,r=this,l=!1,d=r.$slider.width(),a=window.innerWidth||i(window).width();if("window"===r.respondTo?n=a:"slider"===r.respondTo?n=d:"min"===r.respondTo&&(n=Math.min(a,d)),r.options.responsive&&r.options.responsive.length&&null!==r.options.responsive){s=null;for(o in r.breakpoints)r.breakpoints.hasOwnProperty(o)&&(!1===r.originalSettings.mobileFirst?n<r.breakpoints[o]&&(s=r.breakpoints[o]):n>r.breakpoints[o]&&(s=r.breakpoints[o]));null!==s?null!==r.activeBreakpoint?(s!==r.activeBreakpoint||t)&&(r.activeBreakpoint=s,"unslick"===r.breakpointSettings[s]?r.unslick(s):(r.options=i.extend({},r.originalSettings,r.breakpointSettings[s]),!0===e&&(r.currentSlide=r.options.initialSlide),r.refresh(e)),l=s):(r.activeBreakpoint=s,"unslick"===r.breakpointSettings[s]?r.unslick(s):(r.options=i.extend({},r.originalSettings,r.breakpointSettings[s]),!0===e&&(r.currentSlide=r.options.initialSlide),r.refresh(e)),l=s):null!==r.activeBreakpoint&&(r.activeBreakpoint=null,r.options=r.originalSettings,!0===e&&(r.currentSlide=r.options.initialSlide),r.refresh(e),l=s),e||!1===l||r.$slider.trigger("breakpoint",[r,l])}},e.prototype.changeSlide=function(e,t){var o,s,n,r=this,l=i(e.currentTarget);switch(l.is("a")&&e.preventDefault(),l.is("li")||(l=l.closest("li")),n=r.slideCount%r.options.slidesToScroll!=0,o=n?0:(r.slideCount-r.currentSlide)%r.options.slidesToScroll,e.data.message){case"previous":s=0===o?r.options.slidesToScroll:r.options.slidesToShow-o,r.slideCount>r.options.slidesToShow&&r.slideHandler(r.currentSlide-s,!1,t);break;case"next":s=0===o?r.options.slidesToScroll:o,r.slideCount>r.options.slidesToShow&&r.slideHandler(r.currentSlide+s,!1,t);break;case"index":var d=0===e.data.index?0:e.data.index||l.index()*r.options.slidesToScroll;r.slideHandler(r.checkNavigable(d),!1,t),l.children().trigger("focus");break;default:return}},e.prototype.checkNavigable=function(i){var e,t;if(e=this.getNavigableIndexes(),t=0,i>e[e.length-1])i=e[e.length-1];else for(var o in e){if(i<e[o]){i=t;break}t=e[o]}return i},e.prototype.cleanUpEvents=function(){var e=this;e.options.dots&&null!==e.$dots&&(i("li",e.$dots).off("click.slick",e.changeSlide).off("mouseenter.slick",i.proxy(e.interrupt,e,!0)).off("mouseleave.slick",i.proxy(e.interrupt,e,!1)),!0===e.options.accessibility&&e.$dots.off("keydown.slick",e.keyHandler)),e.$slider.off("focus.slick blur.slick"),!0===e.options.arrows&&e.slideCount>e.options.slidesToShow&&(e.$prevArrow&&e.$prevArrow.off("click.slick",e.changeSlide),e.$nextArrow&&e.$nextArrow.off("click.slick",e.changeSlide),!0===e.options.accessibility&&(e.$prevArrow&&e.$prevArrow.off("keydown.slick",e.keyHandler),e.$nextArrow&&e.$nextArrow.off("keydown.slick",e.keyHandler))),e.$list.off("touchstart.slick mousedown.slick",e.swipeHandler),e.$list.off("touchmove.slick mousemove.slick",e.swipeHandler),e.$list.off("touchend.slick mouseup.slick",e.swipeHandler),e.$list.off("touchcancel.slick mouseleave.slick",e.swipeHandler),e.$list.off("click.slick",e.clickHandler),i(document).off(e.visibilityChange,e.visibility),e.cleanUpSlideEvents(),!0===e.options.accessibility&&e.$list.off("keydown.slick",e.keyHandler),!0===e.options.focusOnSelect&&i(e.$slideTrack).children().off("click.slick",e.selectHandler),i(window).off("orientationchange.slick.slick-"+e.instanceUid,e.orientationChange),i(window).off("resize.slick.slick-"+e.instanceUid,e.resize),i("[draggable!=true]",e.$slideTrack).off("dragstart",e.preventDefault),i(window).off("load.slick.slick-"+e.instanceUid,e.setPosition)},e.prototype.cleanUpSlideEvents=function(){var e=this;e.$list.off("mouseenter.slick",i.proxy(e.interrupt,e,!0)),e.$list.off("mouseleave.slick",i.proxy(e.interrupt,e,!1))},e.prototype.cleanUpRows=function(){var i,e=this;e.options.rows>1&&((i=e.$slides.children().children()).removeAttr("style"),e.$slider.empty().append(i))},e.prototype.clickHandler=function(i){!1===this.shouldClick&&(i.stopImmediatePropagation(),i.stopPropagation(),i.preventDefault())},e.prototype.destroy=function(e){var t=this;t.autoPlayClear(),t.touchObject={},t.cleanUpEvents(),i(".slick-cloned",t.$slider).detach(),t.$dots&&t.$dots.remove(),t.$prevArrow&&t.$prevArrow.length&&(t.$prevArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display",""),t.htmlExpr.test(t.options.prevArrow)&&t.$prevArrow.remove()),t.$nextArrow&&t.$nextArrow.length&&(t.$nextArrow.removeClass("slick-disabled slick-arrow slick-hidden").removeAttr("aria-hidden aria-disabled tabindex").css("display",""),t.htmlExpr.test(t.options.nextArrow)&&t.$nextArrow.remove()),t.$slides&&(t.$slides.removeClass("slick-slide slick-active slick-center slick-visible slick-current").removeAttr("aria-hidden").removeAttr("data-slick-index").each(function(){i(this).attr("style",i(this).data("originalStyling"))}),t.$slideTrack.children(this.options.slide).detach(),t.$slideTrack.detach(),t.$list.detach(),t.$slider.append(t.$slides)),t.cleanUpRows(),t.$slider.removeClass("slick-slider"),t.$slider.removeClass("slick-initialized"),t.$slider.removeClass("slick-dotted"),t.unslicked=!0,e||t.$slider.trigger("destroy",[t])},e.prototype.disableTransition=function(i){var e=this,t={};t[e.transitionType]="",!1===e.options.fade?e.$slideTrack.css(t):e.$slides.eq(i).css(t)},e.prototype.fadeSlide=function(i,e){var t=this;!1===t.cssTransitions?(t.$slides.eq(i).css({zIndex:t.options.zIndex}),t.$slides.eq(i).animate({opacity:1},t.options.speed,t.options.easing,e)):(t.applyTransition(i),t.$slides.eq(i).css({opacity:1,zIndex:t.options.zIndex}),e&&setTimeout(function(){t.disableTransition(i),e.call()},t.options.speed))},e.prototype.fadeSlideOut=function(i){var e=this;!1===e.cssTransitions?e.$slides.eq(i).animate({opacity:0,zIndex:e.options.zIndex-2},e.options.speed,e.options.easing):(e.applyTransition(i),e.$slides.eq(i).css({opacity:0,zIndex:e.options.zIndex-2}))},e.prototype.filterSlides=e.prototype.slickFilter=function(i){var e=this;null!==i&&(e.$slidesCache=e.$slides,e.unload(),e.$slideTrack.children(this.options.slide).detach(),e.$slidesCache.filter(i).appendTo(e.$slideTrack),e.reinit())},e.prototype.focusHandler=function(){var e=this;e.$slider.off("focus.slick blur.slick").on("focus.slick blur.slick","*",function(t){t.stopImmediatePropagation();var o=i(this);setTimeout(function(){e.options.pauseOnFocus&&(e.focussed=o.is(":focus"),e.autoPlay())},0)})},e.prototype.getCurrent=e.prototype.slickCurrentSlide=function(){return this.currentSlide},e.prototype.getDotCount=function(){var i=this,e=0,t=0,o=0;if(!0===i.options.infinite)if(i.slideCount<=i.options.slidesToShow)++o;else for(;e<i.slideCount;)++o,e=t+i.options.slidesToScroll,t+=i.options.slidesToScroll<=i.options.slidesToShow?i.options.slidesToScroll:i.options.slidesToShow;else if(!0===i.options.centerMode)o=i.slideCount;else if(i.options.asNavFor)for(;e<i.slideCount;)++o,e=t+i.options.slidesToScroll,t+=i.options.slidesToScroll<=i.options.slidesToShow?i.options.slidesToScroll:i.options.slidesToShow;else o=1+Math.ceil((i.slideCount-i.options.slidesToShow)/i.options.slidesToScroll);return o-1},e.prototype.getLeft=function(i){var e,t,o,s,n=this,r=0;return n.slideOffset=0,t=n.$slides.first().outerHeight(!0),!0===n.options.infinite?(n.slideCount>n.options.slidesToShow&&(n.slideOffset=n.slideWidth*n.options.slidesToShow*-1,s=-1,!0===n.options.vertical&&!0===n.options.centerMode&&(2===n.options.slidesToShow?s=-1.5:1===n.options.slidesToShow&&(s=-2)),r=t*n.options.slidesToShow*s),n.slideCount%n.options.slidesToScroll!=0&&i+n.options.slidesToScroll>n.slideCount&&n.slideCount>n.options.slidesToShow&&(i>n.slideCount?(n.slideOffset=(n.options.slidesToShow-(i-n.slideCount))*n.slideWidth*-1,r=(n.options.slidesToShow-(i-n.slideCount))*t*-1):(n.slideOffset=n.slideCount%n.options.slidesToScroll*n.slideWidth*-1,r=n.slideCount%n.options.slidesToScroll*t*-1))):i+n.options.slidesToShow>n.slideCount&&(n.slideOffset=(i+n.options.slidesToShow-n.slideCount)*n.slideWidth,r=(i+n.options.slidesToShow-n.slideCount)*t),n.slideCount<=n.options.slidesToShow&&(n.slideOffset=0,r=0),!0===n.options.centerMode&&n.slideCount<=n.options.slidesToShow?n.slideOffset=n.slideWidth*Math.floor(n.options.slidesToShow)/2-n.slideWidth*n.slideCount/2:!0===n.options.centerMode&&!0===n.options.infinite?n.slideOffset+=n.slideWidth*Math.floor(n.options.slidesToShow/2)-n.slideWidth:!0===n.options.centerMode&&(n.slideOffset=0,n.slideOffset+=n.slideWidth*Math.floor(n.options.slidesToShow/2)),e=!1===n.options.vertical?i*n.slideWidth*-1+n.slideOffset:i*t*-1+r,!0===n.options.variableWidth&&(o=n.slideCount<=n.options.slidesToShow||!1===n.options.infinite?n.$slideTrack.children(".slick-slide").eq(i):n.$slideTrack.children(".slick-slide").eq(i+n.options.slidesToShow),e=!0===n.options.rtl?o[0]?-1*(n.$slideTrack.width()-o[0].offsetLeft-o.width()):0:o[0]?-1*o[0].offsetLeft:0,!0===n.options.centerMode&&(o=n.slideCount<=n.options.slidesToShow||!1===n.options.infinite?n.$slideTrack.children(".slick-slide").eq(i):n.$slideTrack.children(".slick-slide").eq(i+n.options.slidesToShow+1),e=!0===n.options.rtl?o[0]?-1*(n.$slideTrack.width()-o[0].offsetLeft-o.width()):0:o[0]?-1*o[0].offsetLeft:0,e+=(n.$list.width()-o.outerWidth())/2)),e},e.prototype.getOption=e.prototype.slickGetOption=function(i){return this.options[i]},e.prototype.getNavigableIndexes=function(){var i,e=this,t=0,o=0,s=[];for(!1===e.options.infinite?i=e.slideCount:(t=-1*e.options.slidesToScroll,o=-1*e.options.slidesToScroll,i=2*e.slideCount);t<i;)s.push(t),t=o+e.options.slidesToScroll,o+=e.options.slidesToScroll<=e.options.slidesToShow?e.options.slidesToScroll:e.options.slidesToShow;return s},e.prototype.getSlick=function(){return this},e.prototype.getSlideCount=function(){var e,t,o=this;return t=!0===o.options.centerMode?o.slideWidth*Math.floor(o.options.slidesToShow/2):0,!0===o.options.swipeToSlide?(o.$slideTrack.find(".slick-slide").each(function(s,n){if(n.offsetLeft-t+i(n).outerWidth()/2>-1*o.swipeLeft)return e=n,!1}),Math.abs(i(e).attr("data-slick-index")-o.currentSlide)||1):o.options.slidesToScroll},e.prototype.goTo=e.prototype.slickGoTo=function(i,e){this.changeSlide({data:{message:"index",index:parseInt(i)}},e)},e.prototype.init=function(e){var t=this;i(t.$slider).hasClass("slick-initialized")||(i(t.$slider).addClass("slick-initialized"),t.buildRows(),t.buildOut(),t.setProps(),t.startLoad(),t.loadSlider(),t.initializeEvents(),t.updateArrows(),t.updateDots(),t.checkResponsive(!0),t.focusHandler()),e&&t.$slider.trigger("init",[t]),!0===t.options.accessibility&&t.initADA(),t.options.autoplay&&(t.paused=!1,t.autoPlay())},e.prototype.initADA=function(){var e=this,t=Math.ceil(e.slideCount/e.options.slidesToShow),o=e.getNavigableIndexes().filter(function(i){return i>=0&&i<e.slideCount});e.$slides.add(e.$slideTrack.find(".slick-cloned")).attr({"aria-hidden":"true",tabindex:"-1"}).find("a, input, button, select").attr({tabindex:"-1"}),null!==e.$dots&&(e.$slides.not(e.$slideTrack.find(".slick-cloned")).each(function(t){var s=o.indexOf(t);i(this).attr({role:"tabpanel",id:"slick-slide"+e.instanceUid+t,tabindex:-1}),-1!==s&&i(this).attr({"aria-describedby":"slick-slide-control"+e.instanceUid+s})}),e.$dots.attr("role","tablist").find("li").each(function(s){var n=o[s];i(this).attr({role:"presentation"}),i(this).find("button").first().attr({role:"tab",id:"slick-slide-control"+e.instanceUid+s,"aria-controls":"slick-slide"+e.instanceUid+n,"aria-label":s+1+" of "+t,"aria-selected":null,tabindex:"-1"})}).eq(e.currentSlide).find("button").attr({"aria-selected":"true",tabindex:"0"}).end());for(var s=e.currentSlide,n=s+e.options.slidesToShow;s<n;s++)e.$slides.eq(s).attr("tabindex",0);e.activateADA()},e.prototype.initArrowEvents=function(){var i=this;!0===i.options.arrows&&i.slideCount>i.options.slidesToShow&&(i.$prevArrow.off("click.slick").on("click.slick",{message:"previous"},i.changeSlide),i.$nextArrow.off("click.slick").on("click.slick",{message:"next"},i.changeSlide),!0===i.options.accessibility&&(i.$prevArrow.on("keydown.slick",i.keyHandler),i.$nextArrow.on("keydown.slick",i.keyHandler)))},e.prototype.initDotEvents=function(){var e=this;!0===e.options.dots&&(i("li",e.$dots).on("click.slick",{message:"index"},e.changeSlide),!0===e.options.accessibility&&e.$dots.on("keydown.slick",e.keyHandler)),!0===e.options.dots&&!0===e.options.pauseOnDotsHover&&i("li",e.$dots).on("mouseenter.slick",i.proxy(e.interrupt,e,!0)).on("mouseleave.slick",i.proxy(e.interrupt,e,!1))},e.prototype.initSlideEvents=function(){var e=this;e.options.pauseOnHover&&(e.$list.on("mouseenter.slick",i.proxy(e.interrupt,e,!0)),e.$list.on("mouseleave.slick",i.proxy(e.interrupt,e,!1)))},e.prototype.initializeEvents=function(){var e=this;e.initArrowEvents(),e.initDotEvents(),e.initSlideEvents(),e.$list.on("touchstart.slick mousedown.slick",{action:"start"},e.swipeHandler),e.$list.on("touchmove.slick mousemove.slick",{action:"move"},e.swipeHandler),e.$list.on("touchend.slick mouseup.slick",{action:"end"},e.swipeHandler),e.$list.on("touchcancel.slick mouseleave.slick",{action:"end"},e.swipeHandler),e.$list.on("click.slick",e.clickHandler),i(document).on(e.visibilityChange,i.proxy(e.visibility,e)),!0===e.options.accessibility&&e.$list.on("keydown.slick",e.keyHandler),!0===e.options.focusOnSelect&&i(e.$slideTrack).children().on("click.slick",e.selectHandler),i(window).on("orientationchange.slick.slick-"+e.instanceUid,i.proxy(e.orientationChange,e)),i(window).on("resize.slick.slick-"+e.instanceUid,i.proxy(e.resize,e)),i("[draggable!=true]",e.$slideTrack).on("dragstart",e.preventDefault),i(window).on("load.slick.slick-"+e.instanceUid,e.setPosition),i(e.setPosition)},e.prototype.initUI=function(){var i=this;!0===i.options.arrows&&i.slideCount>i.options.slidesToShow&&(i.$prevArrow.show(),i.$nextArrow.show()),!0===i.options.dots&&i.slideCount>i.options.slidesToShow&&i.$dots.show()},e.prototype.keyHandler=function(i){var e=this;i.target.tagName.match("TEXTAREA|INPUT|SELECT")||(37===i.keyCode&&!0===e.options.accessibility?e.changeSlide({data:{message:!0===e.options.rtl?"next":"previous"}}):39===i.keyCode&&!0===e.options.accessibility&&e.changeSlide({data:{message:!0===e.options.rtl?"previous":"next"}}))},e.prototype.lazyLoad=function(){function e(e){i("img[data-lazy]",e).each(function(){var e=i(this),t=i(this).attr("data-lazy"),o=i(this).attr("data-srcset"),s=i(this).attr("data-sizes")||n.$slider.attr("data-sizes"),r=document.createElement("img");r.onload=function(){e.animate({opacity:0},100,function(){o&&(e.attr("srcset",o),s&&e.attr("sizes",s)),e.attr("src",t).animate({opacity:1},200,function(){e.removeAttr("data-lazy data-srcset data-sizes").removeClass("slick-loading")}),n.$slider.trigger("lazyLoaded",[n,e,t])})},r.onerror=function(){e.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"),n.$slider.trigger("lazyLoadError",[n,e,t])},r.src=t})}var t,o,s,n=this;if(!0===n.options.centerMode?!0===n.options.infinite?s=(o=n.currentSlide+(n.options.slidesToShow/2+1))+n.options.slidesToShow+2:(o=Math.max(0,n.currentSlide-(n.options.slidesToShow/2+1)),s=n.options.slidesToShow/2+1+2+n.currentSlide):(o=n.options.infinite?n.options.slidesToShow+n.currentSlide:n.currentSlide,s=Math.ceil(o+n.options.slidesToShow),!0===n.options.fade&&(o>0&&o--,s<=n.slideCount&&s++)),t=n.$slider.find(".slick-slide").slice(o,s),"anticipated"===n.options.lazyLoad)for(var r=o-1,l=s,d=n.$slider.find(".slick-slide"),a=0;a<n.options.slidesToScroll;a++)r<0&&(r=n.slideCount-1),t=(t=t.add(d.eq(r))).add(d.eq(l)),r--,l++;e(t),n.slideCount<=n.options.slidesToShow?e(n.$slider.find(".slick-slide")):n.currentSlide>=n.slideCount-n.options.slidesToShow?e(n.$slider.find(".slick-cloned").slice(0,n.options.slidesToShow)):0===n.currentSlide&&e(n.$slider.find(".slick-cloned").slice(-1*n.options.slidesToShow))},e.prototype.loadSlider=function(){var i=this;i.setPosition(),i.$slideTrack.css({opacity:1}),i.$slider.removeClass("slick-loading"),i.initUI(),"progressive"===i.options.lazyLoad&&i.progressiveLazyLoad()},e.prototype.next=e.prototype.slickNext=function(){this.changeSlide({data:{message:"next"}})},e.prototype.orientationChange=function(){var i=this;i.checkResponsive(),i.setPosition()},e.prototype.pause=e.prototype.slickPause=function(){var i=this;i.autoPlayClear(),i.paused=!0},e.prototype.play=e.prototype.slickPlay=function(){var i=this;i.autoPlay(),i.options.autoplay=!0,i.paused=!1,i.focussed=!1,i.interrupted=!1},e.prototype.postSlide=function(e){var t=this;t.unslicked||(t.$slider.trigger("afterChange",[t,e]),t.animating=!1,t.slideCount>t.options.slidesToShow&&t.setPosition(),t.swipeLeft=null,t.options.autoplay&&t.autoPlay(),!0===t.options.accessibility&&(t.initADA(),t.options.focusOnChange&&i(t.$slides.get(t.currentSlide)).attr("tabindex",0).focus()))},e.prototype.prev=e.prototype.slickPrev=function(){this.changeSlide({data:{message:"previous"}})},e.prototype.preventDefault=function(i){i.preventDefault()},e.prototype.progressiveLazyLoad=function(e){e=e||1;var t,o,s,n,r,l=this,d=i("img[data-lazy]",l.$slider);d.length?(t=d.first(),o=t.attr("data-lazy"),s=t.attr("data-srcset"),n=t.attr("data-sizes")||l.$slider.attr("data-sizes"),(r=document.createElement("img")).onload=function(){s&&(t.attr("srcset",s),n&&t.attr("sizes",n)),t.attr("src",o).removeAttr("data-lazy data-srcset data-sizes").removeClass("slick-loading"),!0===l.options.adaptiveHeight&&l.setPosition(),l.$slider.trigger("lazyLoaded",[l,t,o]),l.progressiveLazyLoad()},r.onerror=function(){e<3?setTimeout(function(){l.progressiveLazyLoad(e+1)},500):(t.removeAttr("data-lazy").removeClass("slick-loading").addClass("slick-lazyload-error"),l.$slider.trigger("lazyLoadError",[l,t,o]),l.progressiveLazyLoad())},r.src=o):l.$slider.trigger("allImagesLoaded",[l])},e.prototype.refresh=function(e){var t,o,s=this;o=s.slideCount-s.options.slidesToShow,!s.options.infinite&&s.currentSlide>o&&(s.currentSlide=o),s.slideCount<=s.options.slidesToShow&&(s.currentSlide=0),t=s.currentSlide,s.destroy(!0),i.extend(s,s.initials,{currentSlide:t}),s.init(),e||s.changeSlide({data:{message:"index",index:t}},!1)},e.prototype.registerBreakpoints=function(){var e,t,o,s=this,n=s.options.responsive||null;if("array"===i.type(n)&&n.length){s.respondTo=s.options.respondTo||"window";for(e in n)if(o=s.breakpoints.length-1,n.hasOwnProperty(e)){for(t=n[e].breakpoint;o>=0;)s.breakpoints[o]&&s.breakpoints[o]===t&&s.breakpoints.splice(o,1),o--;s.breakpoints.push(t),s.breakpointSettings[t]=n[e].settings}s.breakpoints.sort(function(i,e){return s.options.mobileFirst?i-e:e-i})}},e.prototype.reinit=function(){var e=this;e.$slides=e.$slideTrack.children(e.options.slide).addClass("slick-slide"),e.slideCount=e.$slides.length,e.currentSlide>=e.slideCount&&0!==e.currentSlide&&(e.currentSlide=e.currentSlide-e.options.slidesToScroll),e.slideCount<=e.options.slidesToShow&&(e.currentSlide=0),e.registerBreakpoints(),e.setProps(),e.setupInfinite(),e.buildArrows(),e.updateArrows(),e.initArrowEvents(),e.buildDots(),e.updateDots(),e.initDotEvents(),e.cleanUpSlideEvents(),e.initSlideEvents(),e.checkResponsive(!1,!0),!0===e.options.focusOnSelect&&i(e.$slideTrack).children().on("click.slick",e.selectHandler),e.setSlideClasses("number"==typeof e.currentSlide?e.currentSlide:0),e.setPosition(),e.focusHandler(),e.paused=!e.options.autoplay,e.autoPlay(),e.$slider.trigger("reInit",[e])},e.prototype.resize=function(){var e=this;i(window).width()!==e.windowWidth&&(clearTimeout(e.windowDelay),e.windowDelay=window.setTimeout(function(){e.windowWidth=i(window).width(),e.checkResponsive(),e.unslicked||e.setPosition()},50))},e.prototype.removeSlide=e.prototype.slickRemove=function(i,e,t){var o=this;if(i="boolean"==typeof i?!0===(e=i)?0:o.slideCount-1:!0===e?--i:i,o.slideCount<1||i<0||i>o.slideCount-1)return!1;o.unload(),!0===t?o.$slideTrack.children().remove():o.$slideTrack.children(this.options.slide).eq(i).remove(),o.$slides=o.$slideTrack.children(this.options.slide),o.$slideTrack.children(this.options.slide).detach(),o.$slideTrack.append(o.$slides),o.$slidesCache=o.$slides,o.reinit()},e.prototype.setCSS=function(i){var e,t,o=this,s={};!0===o.options.rtl&&(i=-i),e="left"==o.positionProp?Math.ceil(i)+"px":"0px",t="top"==o.positionProp?Math.ceil(i)+"px":"0px",s[o.positionProp]=i,!1===o.transformsEnabled?o.$slideTrack.css(s):(s={},!1===o.cssTransitions?(s[o.animType]="translate("+e+", "+t+")",o.$slideTrack.css(s)):(s[o.animType]="translate3d("+e+", "+t+", 0px)",o.$slideTrack.css(s)))},e.prototype.setDimensions=function(){var i=this;!1===i.options.vertical?!0===i.options.centerMode&&i.$list.css({padding:"0px "+i.options.centerPadding}):(i.$list.height(i.$slides.first().outerHeight(!0)*i.options.slidesToShow),!0===i.options.centerMode&&i.$list.css({padding:i.options.centerPadding+" 0px"})),i.listWidth=i.$list.width(),i.listHeight=i.$list.height(),!1===i.options.vertical&&!1===i.options.variableWidth?(i.slideWidth=Math.ceil(i.listWidth/i.options.slidesToShow),i.$slideTrack.width(Math.ceil(i.slideWidth*i.$slideTrack.children(".slick-slide").length))):!0===i.options.variableWidth?i.$slideTrack.width(5e3*i.slideCount):(i.slideWidth=Math.ceil(i.listWidth),i.$slideTrack.height(Math.ceil(i.$slides.first().outerHeight(!0)*i.$slideTrack.children(".slick-slide").length)));var e=i.$slides.first().outerWidth(!0)-i.$slides.first().width();!1===i.options.variableWidth&&i.$slideTrack.children(".slick-slide").width(i.slideWidth-e)},e.prototype.setFade=function(){var e,t=this;t.$slides.each(function(o,s){e=t.slideWidth*o*-1,!0===t.options.rtl?i(s).css({position:"relative",right:e,top:0,zIndex:t.options.zIndex-2,opacity:0}):i(s).css({position:"relative",left:e,top:0,zIndex:t.options.zIndex-2,opacity:0})}),t.$slides.eq(t.currentSlide).css({zIndex:t.options.zIndex-1,opacity:1})},e.prototype.setHeight=function(){var i=this;if(1===i.options.slidesToShow&&!0===i.options.adaptiveHeight&&!1===i.options.vertical){var e=i.$slides.eq(i.currentSlide).outerHeight(!0);i.$list.css("height",e)}},e.prototype.setOption=e.prototype.slickSetOption=function(){var e,t,o,s,n,r=this,l=!1;if("object"===i.type(arguments[0])?(o=arguments[0],l=arguments[1],n="multiple"):"string"===i.type(arguments[0])&&(o=arguments[0],s=arguments[1],l=arguments[2],"responsive"===arguments[0]&&"array"===i.type(arguments[1])?n="responsive":void 0!==arguments[1]&&(n="single")),"single"===n)r.options[o]=s;else if("multiple"===n)i.each(o,function(i,e){r.options[i]=e});else if("responsive"===n)for(t in s)if("array"!==i.type(r.options.responsive))r.options.responsive=[s[t]];else{for(e=r.options.responsive.length-1;e>=0;)r.options.responsive[e].breakpoint===s[t].breakpoint&&r.options.responsive.splice(e,1),e--;r.options.responsive.push(s[t])}l&&(r.unload(),r.reinit())},e.prototype.setPosition=function(){var i=this;i.setDimensions(),i.setHeight(),!1===i.options.fade?i.setCSS(i.getLeft(i.currentSlide)):i.setFade(),i.$slider.trigger("setPosition",[i])},e.prototype.setProps=function(){var i=this,e=document.body.style;i.positionProp=!0===i.options.vertical?"top":"left","top"===i.positionProp?i.$slider.addClass("slick-vertical"):i.$slider.removeClass("slick-vertical"),void 0===e.WebkitTransition&&void 0===e.MozTransition&&void 0===e.msTransition||!0===i.options.useCSS&&(i.cssTransitions=!0),i.options.fade&&("number"==typeof i.options.zIndex?i.options.zIndex<3&&(i.options.zIndex=3):i.options.zIndex=i.defaults.zIndex),void 0!==e.OTransform&&(i.animType="OTransform",i.transformType="-o-transform",i.transitionType="OTransition",void 0===e.perspectiveProperty&&void 0===e.webkitPerspective&&(i.animType=!1)),void 0!==e.MozTransform&&(i.animType="MozTransform",i.transformType="-moz-transform",i.transitionType="MozTransition",void 0===e.perspectiveProperty&&void 0===e.MozPerspective&&(i.animType=!1)),void 0!==e.webkitTransform&&(i.animType="webkitTransform",i.transformType="-webkit-transform",i.transitionType="webkitTransition",void 0===e.perspectiveProperty&&void 0===e.webkitPerspective&&(i.animType=!1)),void 0!==e.msTransform&&(i.animType="msTransform",i.transformType="-ms-transform",i.transitionType="msTransition",void 0===e.msTransform&&(i.animType=!1)),void 0!==e.transform&&!1!==i.animType&&(i.animType="transform",i.transformType="transform",i.transitionType="transition"),i.transformsEnabled=i.options.useTransform&&null!==i.animType&&!1!==i.animType},e.prototype.setSlideClasses=function(i){var e,t,o,s,n=this;if(t=n.$slider.find(".slick-slide").removeClass("slick-active slick-center slick-current").attr("aria-hidden","true"),n.$slides.eq(i).addClass("slick-current"),!0===n.options.centerMode){var r=n.options.slidesToShow%2==0?1:0;e=Math.floor(n.options.slidesToShow/2),!0===n.options.infinite&&(i>=e&&i<=n.slideCount-1-e?n.$slides.slice(i-e+r,i+e+1).addClass("slick-active").attr("aria-hidden","false"):(o=n.options.slidesToShow+i,t.slice(o-e+1+r,o+e+2).addClass("slick-active").attr("aria-hidden","false")),0===i?t.eq(t.length-1-n.options.slidesToShow).addClass("slick-center"):i===n.slideCount-1&&t.eq(n.options.slidesToShow).addClass("slick-center")),n.$slides.eq(i).addClass("slick-center")}else i>=0&&i<=n.slideCount-n.options.slidesToShow?n.$slides.slice(i,i+n.options.slidesToShow).addClass("slick-active").attr("aria-hidden","false"):t.length<=n.options.slidesToShow?t.addClass("slick-active").attr("aria-hidden","false"):(s=n.slideCount%n.options.slidesToShow,o=!0===n.options.infinite?n.options.slidesToShow+i:i,n.options.slidesToShow==n.options.slidesToScroll&&n.slideCount-i<n.options.slidesToShow?t.slice(o-(n.options.slidesToShow-s),o+s).addClass("slick-active").attr("aria-hidden","false"):t.slice(o,o+n.options.slidesToShow).addClass("slick-active").attr("aria-hidden","false"));"ondemand"!==n.options.lazyLoad&&"anticipated"!==n.options.lazyLoad||n.lazyLoad()},e.prototype.setupInfinite=function(){var e,t,o,s=this;if(!0===s.options.fade&&(s.options.centerMode=!1),!0===s.options.infinite&&!1===s.options.fade&&(t=null,s.slideCount>s.options.slidesToShow)){for(o=!0===s.options.centerMode?s.options.slidesToShow+1:s.options.slidesToShow,e=s.slideCount;e>s.slideCount-o;e-=1)t=e-1,i(s.$slides[t]).clone(!0).attr("id","").attr("data-slick-index",t-s.slideCount).prependTo(s.$slideTrack).addClass("slick-cloned");for(e=0;e<o+s.slideCount;e+=1)t=e,i(s.$slides[t]).clone(!0).attr("id","").attr("data-slick-index",t+s.slideCount).appendTo(s.$slideTrack).addClass("slick-cloned");s.$slideTrack.find(".slick-cloned").find("[id]").each(function(){i(this).attr("id","")})}},e.prototype.interrupt=function(i){var e=this;i||e.autoPlay(),e.interrupted=i},e.prototype.selectHandler=function(e){var t=this,o=i(e.target).is(".slick-slide")?i(e.target):i(e.target).parents(".slick-slide"),s=parseInt(o.attr("data-slick-index"));s||(s=0),t.slideCount<=t.options.slidesToShow?t.slideHandler(s,!1,!0):t.slideHandler(s)},e.prototype.slideHandler=function(i,e,t){var o,s,n,r,l,d=null,a=this;if(e=e||!1,!(!0===a.animating&&!0===a.options.waitForAnimate||!0===a.options.fade&&a.currentSlide===i))if(!1===e&&a.asNavFor(i),o=i,d=a.getLeft(o),r=a.getLeft(a.currentSlide),a.currentLeft=null===a.swipeLeft?r:a.swipeLeft,!1===a.options.infinite&&!1===a.options.centerMode&&(i<0||i>a.getDotCount()*a.options.slidesToScroll))!1===a.options.fade&&(o=a.currentSlide,!0!==t?a.animateSlide(r,function(){a.postSlide(o)}):a.postSlide(o));else if(!1===a.options.infinite&&!0===a.options.centerMode&&(i<0||i>a.slideCount-a.options.slidesToScroll))!1===a.options.fade&&(o=a.currentSlide,!0!==t?a.animateSlide(r,function(){a.postSlide(o)}):a.postSlide(o));else{if(a.options.autoplay&&clearInterval(a.autoPlayTimer),s=o<0?a.slideCount%a.options.slidesToScroll!=0?a.slideCount-a.slideCount%a.options.slidesToScroll:a.slideCount+o:o>=a.slideCount?a.slideCount%a.options.slidesToScroll!=0?0:o-a.slideCount:o,a.animating=!0,a.$slider.trigger("beforeChange",[a,a.currentSlide,s]),n=a.currentSlide,a.currentSlide=s,a.setSlideClasses(a.currentSlide),a.options.asNavFor&&(l=(l=a.getNavTarget()).slick("getSlick")).slideCount<=l.options.slidesToShow&&l.setSlideClasses(a.currentSlide),a.updateDots(),a.updateArrows(),!0===a.options.fade)return!0!==t?(a.fadeSlideOut(n),a.fadeSlide(s,function(){a.postSlide(s)})):a.postSlide(s),void a.animateHeight();!0!==t?a.animateSlide(d,function(){a.postSlide(s)}):a.postSlide(s)}},e.prototype.startLoad=function(){var i=this;!0===i.options.arrows&&i.slideCount>i.options.slidesToShow&&(i.$prevArrow.hide(),i.$nextArrow.hide()),!0===i.options.dots&&i.slideCount>i.options.slidesToShow&&i.$dots.hide(),i.$slider.addClass("slick-loading")},e.prototype.swipeDirection=function(){var i,e,t,o,s=this;return i=s.touchObject.startX-s.touchObject.curX,e=s.touchObject.startY-s.touchObject.curY,t=Math.atan2(e,i),(o=Math.round(180*t/Math.PI))<0&&(o=360-Math.abs(o)),o<=45&&o>=0?!1===s.options.rtl?"left":"right":o<=360&&o>=315?!1===s.options.rtl?"left":"right":o>=135&&o<=225?!1===s.options.rtl?"right":"left":!0===s.options.verticalSwiping?o>=35&&o<=135?"down":"up":"vertical"},e.prototype.swipeEnd=function(i){var e,t,o=this;if(o.dragging=!1,o.swiping=!1,o.scrolling)return o.scrolling=!1,!1;if(o.interrupted=!1,o.shouldClick=!(o.touchObject.swipeLength>10),void 0===o.touchObject.curX)return!1;if(!0===o.touchObject.edgeHit&&o.$slider.trigger("edge",[o,o.swipeDirection()]),o.touchObject.swipeLength>=o.touchObject.minSwipe){switch(t=o.swipeDirection()){case"left":case"down":e=o.options.swipeToSlide?o.checkNavigable(o.currentSlide+o.getSlideCount()):o.currentSlide+o.getSlideCount(),o.currentDirection=0;break;case"right":case"up":e=o.options.swipeToSlide?o.checkNavigable(o.currentSlide-o.getSlideCount()):o.currentSlide-o.getSlideCount(),o.currentDirection=1}"vertical"!=t&&(o.slideHandler(e),o.touchObject={},o.$slider.trigger("swipe",[o,t]))}else o.touchObject.startX!==o.touchObject.curX&&(o.slideHandler(o.currentSlide),o.touchObject={})},e.prototype.swipeHandler=function(i){var e=this;if(!(!1===e.options.swipe||"ontouchend"in document&&!1===e.options.swipe||!1===e.options.draggable&&-1!==i.type.indexOf("mouse")))switch(e.touchObject.fingerCount=i.originalEvent&&void 0!==i.originalEvent.touches?i.originalEvent.touches.length:1,e.touchObject.minSwipe=e.listWidth/e.options.touchThreshold,!0===e.options.verticalSwiping&&(e.touchObject.minSwipe=e.listHeight/e.options.touchThreshold),i.data.action){case"start":e.swipeStart(i);break;case"move":e.swipeMove(i);break;case"end":e.swipeEnd(i)}},e.prototype.swipeMove=function(i){var e,t,o,s,n,r,l=this;return n=void 0!==i.originalEvent?i.originalEvent.touches:null,!(!l.dragging||l.scrolling||n&&1!==n.length)&&(e=l.getLeft(l.currentSlide),l.touchObject.curX=void 0!==n?n[0].pageX:i.clientX,l.touchObject.curY=void 0!==n?n[0].pageY:i.clientY,l.touchObject.swipeLength=Math.round(Math.sqrt(Math.pow(l.touchObject.curX-l.touchObject.startX,2))),r=Math.round(Math.sqrt(Math.pow(l.touchObject.curY-l.touchObject.startY,2))),!l.options.verticalSwiping&&!l.swiping&&r>4?(l.scrolling=!0,!1):(!0===l.options.verticalSwiping&&(l.touchObject.swipeLength=r),t=l.swipeDirection(),void 0!==i.originalEvent&&l.touchObject.swipeLength>4&&(l.swiping=!0,i.preventDefault()),s=(!1===l.options.rtl?1:-1)*(l.touchObject.curX>l.touchObject.startX?1:-1),!0===l.options.verticalSwiping&&(s=l.touchObject.curY>l.touchObject.startY?1:-1),o=l.touchObject.swipeLength,l.touchObject.edgeHit=!1,!1===l.options.infinite&&(0===l.currentSlide&&"right"===t||l.currentSlide>=l.getDotCount()&&"left"===t)&&(o=l.touchObject.swipeLength*l.options.edgeFriction,l.touchObject.edgeHit=!0),!1===l.options.vertical?l.swipeLeft=e+o*s:l.swipeLeft=e+o*(l.$list.height()/l.listWidth)*s,!0===l.options.verticalSwiping&&(l.swipeLeft=e+o*s),!0!==l.options.fade&&!1!==l.options.touchMove&&(!0===l.animating?(l.swipeLeft=null,!1):void l.setCSS(l.swipeLeft))))},e.prototype.swipeStart=function(i){var e,t=this;if(t.interrupted=!0,1!==t.touchObject.fingerCount||t.slideCount<=t.options.slidesToShow)return t.touchObject={},!1;void 0!==i.originalEvent&&void 0!==i.originalEvent.touches&&(e=i.originalEvent.touches[0]),t.touchObject.startX=t.touchObject.curX=void 0!==e?e.pageX:i.clientX,t.touchObject.startY=t.touchObject.curY=void 0!==e?e.pageY:i.clientY,t.dragging=!0},e.prototype.unfilterSlides=e.prototype.slickUnfilter=function(){var i=this;null!==i.$slidesCache&&(i.unload(),i.$slideTrack.children(this.options.slide).detach(),i.$slidesCache.appendTo(i.$slideTrack),i.reinit())},e.prototype.unload=function(){var e=this;i(".slick-cloned",e.$slider).remove(),e.$dots&&e.$dots.remove(),e.$prevArrow&&e.htmlExpr.test(e.options.prevArrow)&&e.$prevArrow.remove(),e.$nextArrow&&e.htmlExpr.test(e.options.nextArrow)&&e.$nextArrow.remove(),e.$slides.removeClass("slick-slide slick-active slick-visible slick-current").attr("aria-hidden","true").css("width","")},e.prototype.unslick=function(i){var e=this;e.$slider.trigger("unslick",[e,i]),e.destroy()},e.prototype.updateArrows=function(){var i=this;Math.floor(i.options.slidesToShow/2),!0===i.options.arrows&&i.slideCount>i.options.slidesToShow&&!i.options.infinite&&(i.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false"),i.$nextArrow.removeClass("slick-disabled").attr("aria-disabled","false"),0===i.currentSlide?(i.$prevArrow.addClass("slick-disabled").attr("aria-disabled","true"),i.$nextArrow.removeClass("slick-disabled").attr("aria-disabled","false")):i.currentSlide>=i.slideCount-i.options.slidesToShow&&!1===i.options.centerMode?(i.$nextArrow.addClass("slick-disabled").attr("aria-disabled","true"),i.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false")):i.currentSlide>=i.slideCount-1&&!0===i.options.centerMode&&(i.$nextArrow.addClass("slick-disabled").attr("aria-disabled","true"),i.$prevArrow.removeClass("slick-disabled").attr("aria-disabled","false")))},e.prototype.updateDots=function(){var i=this;null!==i.$dots&&(i.$dots.find("li").removeClass("slick-active").end(),i.$dots.find("li").eq(Math.floor(i.currentSlide/i.options.slidesToScroll)).addClass("slick-active"))},e.prototype.visibility=function(){var i=this;i.options.autoplay&&(document[i.hidden]?i.interrupted=!0:i.interrupted=!1)},i.fn.slick=function(){var i,t,o=this,s=arguments[0],n=Array.prototype.slice.call(arguments,1),r=o.length;for(i=0;i<r;i++)if("object"==typeof s||void 0===s?o[i].slick=new e(o[i],s):t=o[i].slick[s].apply(o[i].slick,n),void 0!==t)return t;return o}});

(function ($) {

    $(document).ready(function () {

        console.log('🚀:ready');


        if (window.location.hash) {
            let hash = window.location.hash;
            if ($(hash).length) {
                $('html,body').animate({scrollTop: $(hash).offset().top - $('#header').height()}, 600);
            }
        }

        if ((window.location.href.indexOf('/karriere/jobs/job') > -1)) {
            $('nav[aria-label="breadcrumb"]').hide();
        }

        if ((window.location.href.indexOf('/news/beitrag/') > -1 || window.location.href.indexOf('/news/article/') > -1) && $('input[data-field="seminar_titel"]').length && $('#showRegistrationForm').length) {
            if($('#showRegistrationForm').data('show-form') === 1) {
                // let title = $.trim($('.news-single h1').text());
                let title = $.trim($('#showRegistrationForm').data('seminar-title'));
                $('input[data-field="seminar_titel"]').attr('value', title);
                let url = $('.seminarform form').attr('action');
                url = url.replace('/news/beitrag/',window.location.pathname);
                url = url.replace('/en/news/article/', window.location.pathname);
                $('.seminarform form').attr('action', url);
                $('.seminarform').removeClass('hide-form');
                let content = $('.news-back-btn').clone();
                content.appendTo('.seminarform');
                $('.news-back-btn:last-of-type').addClass('my-3').removeClass('hide-form');
            }
        }

        const header = $('#header'),
            headspacer = $('#headspacer'),
            overlay = $('#overlay');

        let headheight = header.height(),
            winheight = $(window).height(),
            wintotop = $(window).scrollTop(),
            lasttotop = 0,
            stoff = 140,
            delta = 5,
            scrolled = false,
            lang = 'de';

        if ($('html').attr('lang') == 'en-GB' || $('html').attr('lang') == 'en-US' || $('html').attr('lang') == 'en') {
            lang = 'en';
        }

        const FINDER_FORM_IDS = {
            machinefinder: ['maschinenfinder', 'machinefinderEN'],
            servicefinder: ['serviceformular', 'serviceformEN'],
        };
        const FINDER_EVENTS = {
            machinefinder: {
                view: 'machinefinder_form_view',
                submitClick: 'machinefinder_form_submit_click',
                submitSuccess: 'machinefinder_form_submit_success',
            },
            servicefinder: {
                view: 'servicefinder_form_view',
                submitClick: 'servicefinder_form_submit_click',
                submitSuccess: 'servicefinder_form_submit_success',
            },
        };
        const FINDER_PENDING_KEY = 'loedige_finder_form_pending';

        function pushFinderEvent(eventName, formId) {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
                event: eventName,
                form_id: formId || '',
            });
        }

        function resolveFinderFormId(finderKey, $context) {
            const ids = FINDER_FORM_IDS[finderKey] || [];
            const $scope = $context && $context.length ? $context : $(document);
            for (let i = 0; i < ids.length; i++) {
                if ($scope.find('form#' + ids[i]).length) {
                    return ids[i];
                }
            }
            const formId = $scope.find('.form-wrap form').first().attr('id');
            if (formId) {
                return formId;
            }
            return lang === 'en' ? (ids[1] || ids[0] || '') : (ids[0] || '');
        }

        function markFinderFormPending(finderKey, formId) {
            try {
                sessionStorage.setItem(FINDER_PENDING_KEY, JSON.stringify({
                    finder: finderKey,
                    formId: formId,
                    ts: Date.now(),
                }));
            } catch (e) {}
        }

        function clearFinderFormPending() {
            try {
                sessionStorage.removeItem(FINDER_PENDING_KEY);
            } catch (e) {}
        }

        function getFinderFormPending() {
            try {
                const raw = sessionStorage.getItem(FINDER_PENDING_KEY);
                if (!raw) {
                    return null;
                }
                const pending = JSON.parse(raw);
                if (!pending || !pending.finder || !FINDER_EVENTS[pending.finder]) {
                    clearFinderFormPending();
                    return null;
                }
                if (pending.ts && (Date.now() - pending.ts) > 10 * 60 * 1000) {
                    clearFinderFormPending();
                    return null;
                }
                return pending;
            } catch (e) {
                return null;
            }
        }

        function trackFinderFormSuccess() {
            let tracked = false;

            Object.keys(FINDER_FORM_IDS).forEach(function (finderKey) {
                FINDER_FORM_IDS[finderKey].forEach(function (formId) {
                    const el = document.getElementById(formId);
                    if (!el || el.tagName === 'FORM') {
                        return;
                    }
                    pushFinderEvent(FINDER_EVENTS[finderKey].submitSuccess, formId);
                    tracked = true;
                });
            });

            if (tracked) {
                clearFinderFormPending();
                return;
            }

            const pending = getFinderFormPending();
            if (!pending) {
                return;
            }

            const hasFormFrameworkAction = $().getUrlParameter('tx_form_formframework%5Baction%5D') !== false;
            const hasMachinefinderRedirectHint = pending.formId === 'machinefinderEN'
                && (window.location.search.indexOf('machinefinder') !== -1
                    || $().getUrlParameter('machinefinder') !== false);

            if (hasFormFrameworkAction || hasMachinefinderRedirectHint) {
                pushFinderEvent(FINDER_EVENTS[pending.finder].submitSuccess, pending.formId);
                clearFinderFormPending();
            }
        }

        function navCalc() {
            if (header.height() > stoff) {
                headheight = header.height();
            } else {
                headheight = headspacer.height();
            }
        }

        navCalc();
        $(window).resize(function () {
            winheight = $(window).height();
            navCalc();
        });

        function navSwitch() {
            if (wintotop > stoff) {
                header.addClass('sticky');
                headspacer.addClass('sticked');
                headheight = headspacer.height();
            } else {
                headspacer.removeClass('sticked');
                header.removeClass('sticky');
                headheight = header.height();
            }
            if (wintotop > 600) {
                $('#jumptotop').fadeIn();
            } else {
                $('#jumptotop').fadeOut();
            }
            if (Math.abs(lasttotop - wintotop) <= delta) {
                return;
            }
            if (wintotop > lasttotop && wintotop > headheight) {
                header.addClass('goup');
            } else {
                if (wintotop + winheight < $(document).height()) {
                    header.removeClass('goup');
                }
            }
            lasttotop = wintotop;
        }

        navSwitch();

        $(window).scroll(function () {
            wintotop = $(window).scrollTop();
            navSwitch();
        });

        (function ($) {
            const S = {
                nav:        '.navbar-nav',
                rootItem:   '.navbar-nav .nav-item',
                rootLink:   '.navbar-nav .nav-item > a, .navbar-nav .nav-item.subnav .nav-trigger',
                megaShell:  '.megamenu',
                panelAny:   '.meganav-nav',
                // Level 2: Columns/Entries
                lvl2Item:   '.meganav-item',
                lvl2Link:   '.meganav-item > a',
                // Level 3: Abstract/Sub-items
                lvl3Item:   '.megasubnav-item',
                lvl3Link:   '.megasubnav-item > a',
                focusables: 'a,button,[tabindex]:not([tabindex="-1"])'
            };
        
            const state = { openRootId: null, hoverTimer: null };

            let touchedRecently = false;
            let touchTimer = null;
            document.addEventListener('touchend', function() {
                touchedRecently = true;
                clearTimeout(touchTimer);
                touchTimer = setTimeout(function(){ touchedRecently = false; }, 600);
            }, { passive: true });
        
            // ---------- Utilities ----------
            function rootIdFromItem($item){ return $item.attr('data-target'); }
            function $panel(id){ return $('#' + id); }
        
            function setExpanded($root, on){
                $root.attr('aria-expanded', on ? 'true' : 'false');
            }
        
            function openRoot(id, opts={focusFirst:false}) {
                if (!id) return;
                if (state.openRootId && state.openRootId !== id) closeRoot(state.openRootId);
            
                $(S.panelAny).removeClass('show').attr('hidden', true);
                const $p = $panel(id);
                $(S.megaShell).addClass('is-open');            
                $p.removeAttr('hidden');
                requestAnimationFrame(() => {
                    $p.addClass('show');
                    if (opts.focusFirst) {
                        const $first = $p.find(S.lvl2Link).filter(':visible').first();
                        const $target = $first.length ? $first : $p.find(S.focusables).first();
                        if ($target.length) {
                            const el = $target.get(0);
                            if (el && el.focus) {
                                try { el.focus({ preventScroll: true }); } catch (_) { el.focus(); }
                            }
                        }
                    }
                });
                
                const $root = $(`${S.rootItem}[data-target="${id}"]`).find('> a, .nav-trigger').first();
                setExpanded($root, true);
                state.openRootId = id;
            
            }
        
            function closeRoot(id, opts={returnFocus:false}) {
                const $p = $panel(id);
                $p.removeClass('show').attr('hidden', true);
                const $root = $(`${S.rootItem}[data-target="${id}"]`).find('> a, .nav-trigger').first();
                setExpanded($root, false);
            
                // Reset Level 2/3 hover states
                $p.find(S.lvl2Item).removeClass('hover');
                $p.find(S.lvl3Item).removeClass('hover');
            
                if ($(S.panelAny + '.show').length === 0) $(S.megaShell).removeClass('is-open');
                if (opts.returnFocus) $root.trigger('focus');
                if (state.openRootId === id) state.openRootId = null;
            }
        
            function closeAll(){ if (state.openRootId) closeRoot(state.openRootId); }
        
            function focusSibling($items, idx){
                const $candidate = $items.eq(idx);
                if (!$candidate.length) return;
                if ($candidate.is(S.focusables)) {
                    $candidate.trigger('focus');
                } else {
                    const $t = $candidate.find(S.focusables).first();
                    if ($t.length) $t.trigger('focus');
                }
            }

            function syncHoverToFocusedElement(el){
                const $el = $(el);
                const $panelEl = $el.closest(S.panelAny);
                if (!$panelEl.length) return;
                if ($el.closest(S.lvl3Item).length) {
                    const $item3 = $el.closest(S.lvl3Item);
                    const $col = $el.closest(S.lvl2Item);
                    $panelEl.find(S.lvl2Item).removeClass('hover');
                    $panelEl.find(S.lvl3Item).removeClass('hover');
                    $col.addClass('hover');
                    $item3.addClass('hover');
                } else if ($el.closest(S.lvl2Item).length) {
                    const $col = $el.closest(S.lvl2Item);
                    $panelEl.find(S.lvl3Item).removeClass('hover');
                    $col.addClass('hover');
                    $col.siblings(S.lvl2Item).removeClass('hover');
                } else {
                    $panelEl.find(S.lvl2Item).removeClass('hover');
                    $panelEl.find(S.lvl3Item).removeClass('hover');
                }
            }
        
            // ---------- Mouse Bindings ----------
            $(document).on('mouseenter', S.rootItem, function(){
                if (touchedRecently) return;
                clearTimeout(state.hoverTimer);
                openRoot(rootIdFromItem($(this)));
            });

            // Hover on top-level items without submenu closes megamenu
            $(document).on('mouseenter', '.navbar-nav .nav-item:not(.subnav)', function(){
                if (touchedRecently) return;
                clearTimeout(state.hoverTimer);
                closeAll();
            });
        
            $(document).on('mouseleave', `${S.rootItem}, ${S.megaShell}, ${S.panelAny}`, function(){
                if (touchedRecently) return;
                clearTimeout(state.hoverTimer);
                state.hoverTimer = setTimeout(() => {
                    const over = $(`${S.nav}:hover`).length || $(`${S.megaShell}:hover`).length || $(`${S.panelAny}:hover`).length;
                    if (!over) closeAll();
                }, 150);
            });
        
            // Level 2: Hover marks column/entry
            $(document).on('mouseenter', S.lvl2Link, function(){
                if (touchedRecently) return;
                const $col = $(this).closest(S.lvl2Item);
                $col.siblings(S.lvl2Item).removeClass('hover');
                $col.addClass('hover');
            });
        
            // Level 3: Hover marks sub-entry
            $(document).on('mouseenter', S.lvl3Item, function(){
                $(this).siblings(S.lvl3Item).removeClass('hover');
                $(this).addClass('hover');
            }).on('mouseleave', S.lvl3Item, function(){
                // optional gentle removal
                setTimeout(() => $(this).removeClass('hover'), 300);
            });

            // Level 3: Focus within an item closes siblings
            $(document).on('focusin', `${S.lvl3Item} ${S.focusables}`, function(){
                const $item = $(this).closest(S.lvl3Item);
                const $panelEl = $item.closest(S.panelAny);
                $panelEl.find(S.lvl3Item).not($item).removeClass('hover');
                $item.addClass('hover');
            });
        
            // Touch/click: first tap opens panel, second tap follows link
            $(document).on('click', `${S.rootItem}.subnav > a`, function(e){
                const $item = $(this).closest(S.rootItem);
                const id = rootIdFromItem($item);
                if (!id) return;

                if (state.openRootId === id) return;
                e.preventDefault();
                openRoot(id);
            });

            // Touch/click Level 2: first tap opens submenu, second tap follows link
            $(document).on('click', `${S.lvl2Item}.submenu > a`, function(e){
                const $col = $(this).closest(S.lvl2Item);
                if ($col.hasClass('hover')) return;
                e.preventDefault();
                $col.siblings(S.lvl2Item).removeClass('hover');
                $col.addClass('hover');
            });

            // Click outside closes
            $(document).on('click', function(e){
                if ($(e.target).closest(`${S.nav}, ${S.megaShell}, ${S.panelAny}`).length) return;
                closeAll();
            });
        
            // ---------- Keyboard Bindings ----------
            // Top-Level: opens with ArrowDown/Enter/Space, closes with Esc; Left/Right switch root triggers
            $(document).on('keydown', S.rootLink, function(e){
                const $nav = $(this).closest(S.nav);
                const $group = $nav.find('> .nav-item > a, > .nav-item.subnav .nav-trigger').filter(':visible');
                const idx = $group.index(this);
                const $itemAny = $(this).closest('.nav-item');
                const isSubnav = $itemAny.hasClass('subnav');
                const id = isSubnav ? rootIdFromItem($itemAny) : null;

                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    if (idx !== -1) {
                        const next = Math.min(idx + 1, $group.length - 1);
                        focusSibling($group, next);
                    }
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    if (idx !== -1) {
                        const prev = Math.max(idx - 1, 0);
                        focusSibling($group, prev);
                    }
                } else if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                    if (isSubnav) {
                        e.preventDefault();
                        e.stopPropagation();
                        openRoot(id, {focusFirst:true});
                    }
                } else if (e.key === 'Escape') {
                    if (isSubnav) {
                        e.preventDefault();
                        closeRoot(id, {returnFocus:true});
                    }
                }
            });
        
            // Level 2 navigation via arrows (Up/Down globally controlled)
            $(document).on('keydown', S.lvl2Link, function(e){
                const $group = $(this).closest(S.panelAny).find(S.lvl2Item).filter(':visible');
                const $links = $(this).closest(S.panelAny).find(S.lvl2Link).filter(':visible');
                const idx = $links.index(this);
            
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = Math.min(idx + 1, $group.length - 1);
                    focusSibling($group, next);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = Math.max(idx - 1, 0);
                    focusSibling($group, prev);
                } else if (e.key === 'ArrowRight' || e.key === ' ') {
                    // Switch to Level 3: close other Level 3 menus in panel, activate first sub-item
                    e.preventDefault();
                    const $panelEl = $(this).closest(S.panelAny);
                    $panelEl.find(S.lvl2Item).removeClass('hover'); 
                    
                    requestAnimationFrame(() => {
                        const $col = $(this).closest(S.lvl2Item).addClass('hover');
                        
                        // Wait a bit longer if animations are involved (e.g. 100ms)
                        setTimeout(() => {
                            const $items3 = $col.find(S.lvl3Item).filter(':visible');  
                            
                            const $potentialLinks = $items3.find(S.lvl3Link).filter(':visible');
                            
                            let $target;
                            if ($potentialLinks.length) {
                                $target = $potentialLinks.first();
                            } else {
                                // Extended fallback: search explicitly for focusable elements in visible items
                                $target = $items3.find('[tabindex]:visible, a:visible, button:visible, input:visible').first();
                                // Or use your S.focusables if defined: $items3.find(S.focusables).filter(':visible').first();
                            }
                            
                            if ($target && $target.length) {
                                const el = $target.get(0);
                                if (el && el.focus) {
                                    try {
                                        el.focus({ preventScroll: true });
                                    } catch (_) {
                                        el.focus();
                                    }
                                } else {
                                    console.error('Element nicht fokussierbar:', el);
                                }
                            }
                        }, 100); // Adjust wait time to your animation (e.g. = transition-duration)
                    });
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    closeRoot(state.openRootId, {returnFocus:true});
                }
            });
        
            // Level 3 navigation via arrows (Up/Down globally controlled)
            $(document).on('keydown', S.lvl3Link, function(e){
                const $group = $(this).closest(S.lvl2Item).find(S.lvl3Item).filter(':visible');
                const $currentItem = $(this).closest(S.lvl3Item);
                const idx = $group.index($currentItem);
            
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = Math.min(idx + 1, $group.length - 1);
                    $group.removeClass('hover').eq(next).addClass('hover')
                        .find(S.focusables).first().trigger('focus');
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = Math.max(idx - 1, 0);
                    $group.removeClass('hover').eq(prev).addClass('hover')
                        .find(S.focusables).first().trigger('focus');
                } else if (e.key === 'ArrowLeft') {
                    // back to Level 2
                    e.preventDefault();
                    const $group = $(this).closest(S.lvl2Item).find(S.lvl3Item).filter(':visible');
                    $group.removeClass('hover');
                    const $colLink = $(this).closest(S.lvl2Item).first();
                    $colLink.removeClass('hover');
                    $colLink.find(S.focusables).first().trigger('focus');
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    closeRoot(state.openRootId, {returnFocus:true});
                }
            });
        

            // ---------- ARIA/Init ----------
            $(function(){
                // mark all root triggers as disclosure
                $(S.rootItem).each(function(){
                    const id = rootIdFromItem($(this));
                    $(this).find('> a, .nav-trigger').attr({
                    'aria-expanded':'false',
                    'aria-controls': id
                    });
                });
                $(S.panelAny).attr('hidden', true).removeClass('show');
                $(S.megaShell).removeClass('is-open');
            });
        
            // ---------- External API ----------
            window.MegaNav = {
            open:  id => openRoot(id, {focusFirst:false}),
            focus: id => openRoot(id, {focusFirst:true}),
            close: id => closeRoot(id),
            closeAll
            };
        })(jQuery);

        $(document).on('click','.toggle-navigation',function() {

            if ($(this).hasClass('is-active')) {
                $(this).removeClass('is-active');
                $('body').removeClass('overflow navigation-open');
                $('#navigation').removeClass('open');
            } else {
                $(this).addClass('is-active');
                $('body').addClass('overflow navigation-open');
                $('#navigation').addClass('open');

            }
        });
        $(document).on('click','.megamenu-close',function(e) {
            $('.meganav-nav').removeClass('show')
            $('.megamenu').removeClass('is-open');
        });

        if(window.matchMedia("(max-width: 1023px)").matches) {

            const mainnav = $('.mainnav-nav'),
                subnav = $('.subnav-nav');

            $(document).on('click touchend', '.mainnav .sublink', function (e) {
                e.preventDefault(e);
                e.stopPropagation(e);
                const parent = $(this).parent('li');

                if (parent.hasClass('active')) {
                    let target = $(this).attr('href');
                    window.location = target;
                } else {
                    if (mainnav.hasClass('submenu')) {
                        subnav.addClass('submenu');
                        $('.mainnav-item.active').children('.mainnav-link').addClass('hide');
                    } else {
                        mainnav.addClass('submenu');
                    }
                    $('.navigation .nav-back').addClass('show');
                    parent.addClass('active');
                }
            });


            $(document).on('click touchend', '.navigation .nav-back', function (e) {
                e.preventDefault(e);
                e.stopPropagation(e);

                if (subnav.hasClass('submenu')) {
                    subnav.removeClass('submenu');
                    subnav.children('li').removeClass('active');
                    mainnav.find('.mainnav-link').removeClass('hide');
                } else {
                    if (mainnav.hasClass('submenu')) {
                        mainnav.removeClass('submenu');
                        mainnav.children('li').removeClass('active');
                        mainnav.find('.mainnav-link').removeClass('hide');
                        $(this).removeClass('show');
                    }
                }
            });
        }


        $('.header__search--input').focus(function() {
            if ($(this).is(":focus")) {
                $('.header__search').addClass('open');
            }
        });
        $('.header__search--input').bind('keypress keydown keyup', function (e) {
            if (e.keyCode == 13) {
                e.preventDefault();
                $('.header__search').submit();
            }
            if (e.keyCode == 27) {
                e.preventDefault();
                $('.header__search').removeClass('open');
                $(this).blur();
            }
        });

        $('.header__search .search-btn').on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if ($('.header__search').hasClass('open')){
                $('.header__search').submit();
            } else {
                $('.header__search').addClass('open');
                setTimeout(function() {
                    $('.header__search--input').focus();
                    $('.header__search').on('focusout', function(event) {
                        if (!this.contains(event.relatedTarget)) {
                            $(this).removeClass('open');
                        }
                    });
                }, 600);
            }
        });
        $('.header__search .search-close').on('click', function (e) {
            e.preventDefault();
            if ($('.header__search').hasClass('open')){
                $('.header__search').removeClass('open');
            }
        });

        if ($().getUrlParameter('tx_solr%5Bq%5D') !== false) {
            $('.header__search--input').val($().getUrlParameter('tx_solr%5Bq%5D'));
            $('.header__search').addClass('open');
        }

        if ($().getUrlParameter('tx_form_formframework%5Baction%5D') !== false) {
            let message = $('.confirmation-message').html();
            if (message !== undefined) {
                $('<div class="alert alert-success text-center mb-3" role="alert">'+message+'</div>').insertBefore('h1');
                const path = window.location.pathname || '';
                const slugsToHideOriginal = ['request-for-quotation', 'angebotsanfrage'];
                if (slugsToHideOriginal.some(slug => path.includes(slug))) {
                    $('.confirmation-message').remove();
                }
            }
        }

        trackFinderFormSuccess();

        function applyQuotationFormOffset() {
            $('#angebotsanfrage-7127, #angebotsanfrageEN-7127').each(function () {
                const $lastRow = $(this).find('.form-row').last();
                const $lastCol = $lastRow.find('.col-12.col-sm-6').last();

                if ($lastCol.length) {
                    $lastCol.addClass('offset-sm-6');
                }
            });
        }

        applyQuotationFormOffset();

        if ('MutationObserver' in window) {
            const quotationFormObserver = new MutationObserver(function () {
                applyQuotationFormOffset();
            });

            quotationFormObserver.observe(document.body, {
                childList: true,
                subtree: true
            });
        }

        // $(document).on('click', '.search-toggle', function (e) {
        //     e.preventDefault(e);
        //     $('.search-form').toggleClass('open');
        //     $(this).toggleClass('active');
        //
        //     if($(this).hasClass('active')) {
        //         $('#search').focus();
        //     }
        // });

        function equalizeSlideHeights() {
            var $slides = $('#slider .slider-item');
            $slides.css('min-height', '');
            if ($slides.length) $slides[0].offsetHeight;

            if (window.innerWidth < 992) {
                var maxHeight = 0;
                $slides.each(function() {
                    maxHeight = Math.max(maxHeight, this.scrollHeight);
                });
                if (maxHeight > 0) {
                    $slides.css('min-height', maxHeight + 'px');
                }
            }
        }

        if($('#slider').length) {
            if($('#slider .slider-item').length > 1) {
                let time = 2,
                    $bar,
                    $slick,
                    isPause,
                    tick,
                    percentTime;
                $slick = $('#slider .slider-container');
                $slick.slick({
                    slide: '.slider-item',
                    rows: 0,
                    slidesToScroll: 1,
                    slidesToShow: 1,
                    lazyLoad: 'ondemand',
                    autoplaySpeed: 6000,
                    dots: true,
                    focusOnSelect: false,
                    nextArrow:$('.slick-next'),
                    prevArrow:$('.slick-prev'),
                    pauseOnDotsHover: true,
                    pauseOnFocus: true,
                });
                $bar = $('.slider-progress .progress');

                $('.slider-container').on({
                    mouseenter: function() {
                        isPause = true;
                    },
                    mouseleave: function() {
                        isPause = false;
                    }
                });

                // Pausiere Slider wenn ein Element im Inneren fokussiert wird
                $(document).on('focusin', '.slider-container *', function() {
                    isPause = true;
                });

                $(document).on('focusout', '.slider-container *', function() {
                    // Kurze Verzögerung, um sicherzustellen, dass kein anderes Element fokussiert wird
                    setTimeout(function() {
                        if (!$('.slider-container').find(':focus').length) {
                            isPause = false;
                        }
                    }, 50);
                });

                // Zusätzliche Behandlung für Tab-Navigation
                $(document).on('keydown', function(e) {
                    if (e.keyCode === 9) { // Tab-Taste
                        setTimeout(function() {
                            if ($('.slider-container').find(':focus').length > 0) {
                                isPause = true;
                            } else {
                                isPause = false;
                            }
                        }, 10);
                    }
                });
                function startProgressbar() {
                    resetProgressbar();
                    percentTime = 0;
                    isPause = false;
                    tick = setInterval(interval, 30);
                }
                function interval() {
                    if(isPause === false) {
                        percentTime += 1 / (time+0.1);
                        $bar.css({
                            width: percentTime+"%"
                        });
                        if(percentTime >= 100)
                        {
                            $slick.slick('slickNext');
                            startProgressbar();
                        }
                    }
                }
                function resetProgressbar() {
                    $bar.css({
                        width: 0+'%'
                    });
                    clearTimeout(tick);
                }
                startProgressbar();
                equalizeSlideHeights();
            } else {
                $slick = $('#slider .slider-container');
                $slick.slick({
                    slide: '.slider-item',
                    rows: 0,
                    slidesToScroll: 1,
                    slidesToShow: 1,
                    lazyLoad: 'ondemand',
                    autoplaySpeed: 6000,
                    infinite: false,
                    arrows: false,
                    dots: false,
                    pauseOnHover: false,
                    focusOnSelect: false,
                });
                $('#slider .slick-arrow').remove();
                equalizeSlideHeights();
            }

            var resizeTimer, resizeRecalcTimer;
            $(window).on('resize', function() {
                clearTimeout(resizeTimer);
                clearTimeout(resizeRecalcTimer);
                resizeTimer = setTimeout(equalizeSlideHeights, 150);
                resizeRecalcTimer = setTimeout(equalizeSlideHeights, 600);
            });
        }

        $('.slider-light-inner').each(function() {
            var $el = $(this);
            if($el.find('.slider-light-item').length > 0) {
                $el.slick({
                    slide: '.slider-light-item',
                    rows: 0,
                    slidesToScroll: 1,
                    slidesToShow: 1,
                    adaptiveHeight: true,
                    dots: true,
                    arrows: true,
                    infinite: true,
                    autoplay: true,
                    autoplaySpeed: 5000,
                    speed: 300,
                    lazyLoad: 'ondemand',
                    focusOnSelect: false,
                    prevArrow: '<button type="button" class="slick-prev slick-arrow">Previous</button>',
                    nextArrow: '<button type="button" class="slick-next slick-arrow">Next</button>',
                });
            }
        });

        if($('#news-slider').length) {
            $("#news-slider").slick({
                "accessibility": true,
                "adaptiveHeight": false,
                "autoplay": false,
                "autoplaySpeed": 3000,
                "arrows": true,
                "prevArrow": "<button type=\"button\" class=\"slick-prev\">Previous<\/button>",
                "nextArrow": "<button type=\"button\" class=\"slick-next\">Next<\/button>",
                "centerMode": false,
                "centerPadding": "50px",
                "cssEase": "ease",
                "dots": false,
                "dotsClass": "slick-dots",
                "draggable": true,
                "fade": false,
                "focusOnSelect": false,
                "easing": "linear",
                "edgeFriction": 0,
                "infinite": true,
                "initialSlide": 0,
                "lazyLoad": "ondemand",
                "mobileFirst": false,
                "pauseOnFocus": true,
                "pauseOnHover": true,
                "pauseOnDotsHover": false,
                "respondTo": "window",
                "rows": 1,
                "slidesPerRow": 1,
                "slidesToShow": 1,
                "slidesToScroll": 1,
                "speed": 300,
                "swipe": true,
                "swipeToSlide": false,
                "touchMove": true,
                "touchThreshold": 5,
                "useCSS": true,
                "useTransform": true,
                "variableWidth": false,
                "vertical": false,
                "verticalSwiping": false,
                "rtl": false,
                "waitForAnimate": true
            });
        }

        $('#jumptotop').click(function() {
            $('body,html').animate({ scrollTop: 0}, 600);
        });

        if($('#machinefinder').length) {

            // if(window.matchMedia("(max-width: 575px)").matches){
            //     $('#machinefinder').find('.step-1').removeClass('active');
            //     $(document).on('click','#machinefinder .step',function() {
            //         if (!$('#machinefinder').find('.step-1').hasClass('active') && !$('#machinefinder').find('.step-1').hasClass('done')) {
            //             $('#machinefinder').find('.step-1').addClass('active');
            //         }
            //     });
            // }

            let stepnr = 0,
                steps = [],
                stepcats = [],
                stepsresults = [],
                contacts = [];

            function resetSteps() {
                stepnr = 0;
                steps = [];
                $('#machinefinder .find-hint').addClass('show');
                $('#machinefinder .contacts-container').removeClass('show');
                $('#machinefinder .selected-branch').empty();
                $('#machinefinder .contacts-container').find('.c-item').removeClass('active').addClass('d-none');
                $('#machinefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', '');
                $('#machinefinder .form-wrap').addClass('d-none');
                $('#machinefinder .steps').fadeOut();
                $('#machinefinder .steps').children('.step').each(function() {
                    $(this).removeClass('active done');
                });
                $('#machinefinder .steps').find('.step').each(function() {
                    $(this).removeClass('active').attr('data-value', '').find('.value').empty();
                });
                $('#machinefinder .steps').find('.btn-sicon').removeClass('disabled');
                $('#machinefinder .results').find('.m-item').remove();
                $('#machinefinder').find('.contacts').empty();
                $('#machinefinder .step-1').addClass('active');
                $('#machinefinder .steps').fadeIn();
                $('#machinefinder .show-form').fadeIn();
                $('#machinefinder .btn-sicon.turnkey').parent().removeClass('hide');
                $('#machinefinder .reset-steps').fadeOut().toggleClass('muted');
                $('html,body').animate({ scrollTop: $('#machinefinder').offset().top-140 }, 600);
            }

            function switchSteps(num) {
                steps = [];
                stepnr = num;
                $('#machinefinder').find('.step').each(function() {
                    $(this).removeClass('active');
                });
                $('#machinefinder .step[data-step="'+stepnr+'"]').removeClass('done').addClass('active');
                $('#machinefinder').find('.step').each(function(i) {
                    if(i>=stepnr-1) {
                        $(this).removeClass('done').attr('data-value', '').find('.value').empty();
                    }
                });
                if(num == 1) {
                    $('#machinefinder .find-hint').addClass('show');
                    $('#machinefinder .contacts-container').removeClass('show');
                    $('#machinefinder .selected-branch').empty();
                    $('#machinefinder .contacts-container').find('.c-item').removeClass('active').addClass('d-none');
                    $('#machinefinder .btn-sicon.turnkey').parent().removeClass('hide');
                    $('#machinefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', '');
                    $('#machinefinder .steps').find('.btn-sicon').removeClass('disabled').attr('tabindex', '0');
                    $('html,body').animate({ scrollTop: $('#machinefinder .contacts-container').offset().top-140 }, 600);
                } else {
                    checkResults();
                    $('html,body').animate({ scrollTop: $('#machinefinder .step.active').offset().top-140 }, 600);
                }
            }

            function checkResults() {
                steps = [];
                stepcats = [];
                stepsresults = [];
                $('#machinefinder').find('.step').each(function() {
                    const stepval = $(this).find('.value').text();
                    if(stepval !== '' && stepval !== undefined) {
                        steps.push(stepval);
                    }
                });
                $('#machinefinder .stepresults').children('.m-item').each(function() {
                    let cats = $(this).data('category');
                    let show = true;
                    for(let i=0;i<steps.length;i++) {
                        if(cats.indexOf(steps[i]) == -1) {
                            show = false;
                        }
                    }
                    if(show == true) {
                        let categories = cats.split(" ");
                        categories.forEach(function(category) {
                            if(stepcats.indexOf(category) === -1) {
                                stepcats.push(category);
                            }
                        });
                    }
                });
                stepsresults = stepcats.join(" ");
                $('#machinefinder .steps').find('.btn-sicon').removeClass('disabled').attr('tabindex', '0');
                $('#machinefinder .step:not(.done)').find('.btn-sicon').each(function() {
                    const title = $(this).attr('title');
                    if(stepsresults.indexOf(title) == -1) {
                        $(this).addClass('disabled').attr('tabindex', '-1');
                    }
                });
            }

            function showResults() {
                steps = [];
                stepsresults = [];
                contacts = [];
                $('#machinefinder .results').find('.m-item').remove();
                $('#machinefinder').find('.contacts').empty();
                $('#machinefinder').find('.step').each(function() {
                    const stepval = $(this).find('.value').text();
                    if(stepval !== '' && stepval !== undefined) {
                        steps.push(stepval);
                    }
                });

                $('#machinefinder .stepresults').children('.m-item').each(function() {
                    let cats = $(this).data('category');
                    let show = true;
                    for(let i=0;i<steps.length;i++) {
                        if(cats.indexOf(steps[i]) == -1) {
                            show = false;
                        }
                    }
                    if(show == true) {
                        let item = $(this).clone()
                        stepsresults.push(item);
                    }
                });

                $('#machinefinder .contacts-container').find('.c-item.active').each(function() {
                    var contact = $(this).clone()
                    contacts.push(contact);
                });

                if(stepsresults.length>0) {
                    $('#machinefinder ').find('.results').prepend(stepsresults);
                    $('#machinefinder ').find('.noresults').hide();
                } else {
                    $('#machinefinder ').find('.noresults').show();
                }
                if(contacts.length>1) {
                    $('#machinefinder').find('span.single').removeClass('show');
                    $('#machinefinder').find('span.multi').addClass('show');
                } else {
                    $('#machinefinder').find('span.single').addClass('show');
                    $('#machinefinder').find('span.multi').removeClass('show');
                }
                $('#machinefinder').find('.contacts').append(contacts);

            }

            $(document).on('click','#machinefinder .btn-sicon',function(e) {
                e.preventDefault();

                const title = $(this).attr('title'),
                    step = $(this).closest('.step'),
                    num = step.attr('data-step');
                let contactCount = 0;

                if(num == 1) {
                    $('#machinefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', title);
                    $('#machinefinder .find-hint').removeClass('show');
                    $('#machinefinder .selected-branch').text(title);
                    $('#machinefinder .contacts-container').addClass('show');
                    $('#machinefinder .contacts-container').find('.c-item').each(function() {
                        let cats = $(this).data('category');
                        if(cats.indexOf(title) != -1) {
                            $(this).addClass('active').removeClass('d-none');
                            contactCount++;
                        }
                    });
                    if(contactCount>1) {
                        $('#machinefinder').find('span.single').removeClass('show');
                        $('#machinefinder').find('span.multi').addClass('show');
                    } else {
                        $('#machinefinder').find('span.single').addClass('show');
                        $('#machinefinder').find('span.multi').removeClass('show');
                    }
                }
                if(num == 99 && $('#machinefinder .step-1').attr('data-value') == 'Pharma' && $('#machinefinder .step-2').attr('data-value') == 'Coaten' && title == 'Entwicklung') {
                    step.attr('data-value', '').removeClass('active').addClass('done');
                    $('#machinefinder .step-final').addClass('active')
                    showResults();
                } else {
                    step.attr('data-value', title).find('.value').text(title);
                    step.removeClass('active').addClass('done').next().addClass('active');
                    if(num == 1) {
                        if (lang == 'en') {
                            if (title == 'Building materials' || title == 'Metallurgy' || title == 'Polysaccharides') {
                                $('#machinefinder .btn-sicon.turnkey').parent().addClass('hide');
                            }
                        } else {
                            if (title == 'Baustoffe' || title == 'Metallurgie' || title == 'Polysaccharide') {
                                $('#machinefinder .btn-sicon.turnkey').parent().addClass('hide');
                            }
                        }
                    }
                }
                if(step.hasClass('last')) {
                    showResults();
                } else {
                    checkResults();
                }
                if(num == 1) {
                    if(window.matchMedia("(max-width: 991px)").matches){
                        $('html,body').animate({ scrollTop: $('#machinefinder .step.active').offset().top-140 }, 600);
                    } else {
                        $('html,body').animate({ scrollTop: $('#machinefinder .contacts-container').offset().top-140 }, 600);
                    }
                } else {
                    $('html,body').animate({ scrollTop: $('#machinefinder .step.active').offset().top-140 }, 600);
                }
                $('#machinefinder .reset-steps').fadeIn().toggleClass('muted');

            });

            $(document).on('click','#machinefinder .step.done',function() {
                const stepnum = $(this).data('step');
                switchSteps(stepnum);
            });

            $(document).on('click','#machinefinder .reset-steps',function(e) {
                e.preventDefault();
                resetSteps();
            });

            $(document).on('click','#machinefinder .link-back',function(e) {
                e.preventDefault();
                $(this).parents('.step.active').prev('.step.done').trigger('click');
            });

            $(document).on('click','#machinefinder .show-form',function(e) {
                e.preventDefault();
                const formId = resolveFinderFormId('machinefinder', $('#machinefinder'));
                pushFinderEvent(FINDER_EVENTS.machinefinder.view, formId);
                $(this).fadeOut();
                $('#machinefinder .form-wrap').removeClass('d-none');
            });

            $(document).on('click', '#machinefinder span.submit button', function () {
                const formId = $(this).closest('form').attr('id')
                    || resolveFinderFormId('machinefinder', $('#machinefinder'));
                markFinderFormPending('machinefinder', formId);
                pushFinderEvent(FINDER_EVENTS.machinefinder.submitClick, formId);
            });

        }

        if($('#servicefinder').length) {

            if (window.matchMedia("(max-width: 575px)").matches) {
                $('#servicefinder').find('.step-1').removeClass('active');
                $(document).on('click', '#servicefinder .step', function () {
                    if (!$('#servicefinder').find('.step-1').hasClass('active') && !$('#servicefinder').find('.step-1').hasClass('done')) {
                        $('#servicefinder').find('.step-1').addClass('active');
                    }
                });
            }

            let serviceStepnr = 0,
                serviceSteps = [],
                serviceContacts = []
            serviceType = '';
            serviceMachine = '';
            serviceBranch = '';

            function resetServiceSteps() {
                serviceStepnr = 0;
                serviceSteps = [];
                serviceType = '';
                serviceMachine = '';
                serviceBranch = '';
                $('#servicefinder .contacts-container').removeClass('show');
                $('#servicefinder .selected-branch').empty();
                $('#servicefinder .contacts-container').find('.c-item').removeClass('active').addClass('d-none');
                $('#servicefinder .form-wrap').find('input[data-field="bitte_schicken_sie_ein_angebot_uber"]').attr('value', '');
                $('#servicefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', '');
                $('#servicefinder .form-wrap').addClass('d-none');
                $('#servicefinder .steps').fadeOut();
                $('#servicefinder .steps').children('.step').each(function() {
                    $(this).removeClass('active done muted');
                });
                $('#servicefinder .steps').find('.step').each(function() {
                    $(this).removeClass('active').attr('data-value', '').find('.value').empty();
                });
                $('#servicefinder .step-1').addClass('active');
                $('#servicefinder .steps').fadeIn();
                $('#servicefinder .show-form').fadeIn();
                $('#servicefinder .reset-steps').fadeOut();
                $('html,body').animate({ scrollTop: $('#servicefinder').offset().top-140 }, 600);
            }

            function switchServiceSteps(num) {
                serviceSteps = [];
                serviceStepnr = num;
                $('#servicefinder .contacts-container').find('.c-item').removeClass('active').addClass('d-none');
                $('#servicefinder').find('.step').each(function() {
                    $(this).removeClass('active');
                });
                $('#servicefinder .step[data-step="'+serviceStepnr+'"]').removeClass('done muted').addClass('active');
                $('#servicefinder').find('.step').each(function(i) {
                    if(i>=serviceStepnr-1) {
                        $(this).removeClass('done muted').attr('data-value', '').find('.value').empty();
                    }
                });

                serviceBranch = '';
                $('#servicefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', '');
                if(num == 2) {
                    serviceMachine = '';
                }
                if(num == 1){
                    serviceMachine = '';
                    serviceType = '';
                    $('#servicefinder .form-wrap').find('input[data-field="bitte_schicken_sie_ein_angebot_uber"]').attr('value', '');
                }
                $('html,body').animate({ scrollTop: $('#servicefinder .step.active').offset().top-140 }, 600);
            }

            function showServiceResults(step) {
                console.log('Service: '+serviceType);
                console.log('Machine: '+serviceMachine);
                console.log('Branche: '+serviceBranch);

                let contactCounter = 0,
                    filterCategory = '';

                if(step == 1) {
                    filterCategory = serviceType;
                } else {
                    if(serviceMachine == 'Loedige') {
                        filterCategory = serviceBranch;
                    } else {
                        filterCategory = serviceMachine;
                    }
                }

                $('#servicefinder .contacts-container').find('.c-item').each(function () {
                    let cats = $(this).data('category');
                    if (cats.indexOf(filterCategory) != -1) {
                        $(this).addClass('active').removeClass('d-none');
                        contactCounter++;
                    }
                });

                $('#servicefinder .contacts-container').addClass('show');
                if(contactCounter>1) {
                    $('#servicefinder').find('span.single').removeClass('show');
                    $('#servicefinder').find('span.multi').addClass('show');
                } else {
                    $('#servicefinder').find('span.single').addClass('show');
                    $('#servicefinder').find('span.multi').removeClass('show');
                }
            }

            $(document).on('click','#servicefinder .btn-white, #servicefinder .btn-sicon, #servicefinder .btn-outline',function(e) {
                e.preventDefault();

                if($(this).hasClass('goto-page')) {
                    let target = $(this).attr('href');
                    window.location = target;
                } else {
                    const serviceTitle = $(this).attr('title'),
                        serviceStep = $(this).closest('.step'),
                        stepNum = serviceStep.attr('data-step');

                    serviceStep.attr('data-value', serviceTitle).find('.value').text(serviceTitle);

                    if(stepNum == 1) {
                        serviceType = serviceTitle;
                        $('#servicefinder .form-wrap').find('input[data-field="bitte_schicken_sie_ein_angebot_uber"]').attr('value', serviceTitle);
                    }
                    if(stepNum == 2) {
                        serviceMachine = serviceTitle;
                    }
                    if(stepNum == 3) {
                        serviceBranch = serviceTitle;
                        $('#servicefinder .form-wrap').find('input[data-field="0-2/loedige_branche"]').attr('value', serviceTitle);
                    }

                    if((stepNum == 2 && serviceTitle != 'Loedige') || $(this).hasClass('goto-results')) {
                        serviceStep.removeClass('active').addClass('done');
                        if(stepNum == 1) {
                            $('.step-2').addClass('muted')
                        }
                        $('.step-3').addClass('muted')
                        $('#servicefinder .step-final').addClass('active')
                        showServiceResults(stepNum);
                    } else {
                        serviceStep.removeClass('active').addClass('done').next().addClass('active');
                        if(serviceStep.hasClass('last')) {
                            showServiceResults(stepNum);
                        }
                    }

                    $('html,body').animate({ scrollTop: $('#servicefinder .step.active').offset().top-140 }, 600);
                    $('#servicefinder .reset-steps').fadeIn();
                }

            });

            $(document).on('click','#servicefinder .step.done',function() {
                const stepnum = $(this).data('step');
                switchServiceSteps(stepnum);
            });

            $(document).on('click','#servicefinder .reset-steps, #servicefinder .reset-finder',function(e) {
                e.preventDefault();
                resetServiceSteps();
            });

            $(document).on('click','#servicefinder .link-back',function(e) {
                e.preventDefault();
                $(this).parents('.step.active').prevAll('.step.done').first().trigger('click');
                if($(this).parents('.step.active').prev('.step').hasClass('done')) {
                } else {
                }
            });

            $(document).on('click','#servicefinder .show-form',function(e) {
                e.preventDefault();
                const formId = resolveFinderFormId('servicefinder', $('#servicefinder'));
                pushFinderEvent(FINDER_EVENTS.servicefinder.view, formId);
                $(this).fadeOut();
                $('#servicefinder .form-wrap').removeClass('d-none');
            });

            $(document).on('click', '#servicefinder span.submit button', function () {
                const formId = $(this).closest('form').attr('id')
                    || resolveFinderFormId('servicefinder', $('#servicefinder'));
                markFinderFormPending('servicefinder', formId);
                pushFinderEvent(FINDER_EVENTS.servicefinder.submitClick, formId);
            });

        }


        if($('body').hasClass('contact')) {
            var countries = [
                {id: "AF", en: "Afghanistan", de: "Afghanistan"},
                {id: "AO", en: "Angola", de: "Angola"},
                {id: "AL", en: "Albania", de: "Albanien"},
                {id: "AE", en: "United Arab Emirates", de: "Vereinigte Arabische Emirate"},
                {id: "AR", en: "Argentina", de: "Argentinien"},
                {id: "AM", en: "Armenia", de: "Armenien"},
                {id: "AU", en: "Australia", de: "Australien"},
                {id: "AT", en: "Austria", de: "Österreich"},
                {id: "AZ", en: "Azerbaijan", de: "Aserbaidschan"},
                {id: "BH", en: "Bahrain", de: "Bahrain"},
                {id: "MO", en: "Macau", de: "Macau"},
                {id: "BI", en: "Burundi", de: "Burundi"},
                {id: "BE", en: "Belgium", de: "Belgien"},
                {id: "BJ", en: "Benin", de: "Benin"},
                {id: "BF", en: "Burkina Faso", de: "Burkina Faso"},
                {id: "BD", en: "Bangladesh", de: "Bangladesch"},
                {id: "BG", en: "Bulgaria", de: "Bulgarien"},
                {id: "BA", en: "Bosnia and Herz.", de: "Bosnien und Herz."},
                {id: "BY", en: "Belarus", de: "Weißrussland"},
                {id: "BZ", en: "Belize", de: "Belize"},
                {id: "BO", en: "Bolivia", de: "Bolivien "},
                {id: "BR", en: "Brazil", de: "Brasilien"},
                {id: "BN", en: "Brunei", de: "Brunei"},
                {id: "BT", en: "Bhutan", de: "Bhutan"},
                {id: "BW", en: "Botswana", de: "Botswana"},
                {id: "CF", en: "Central African Rep.", de: "Zentralafrikanische Rep."},
                {id: "CA", en: "Canada", de: "Kanada"},
                {id: "CH", en: "Switzerland", de: "Schweiz"},
                {id: "CL", en: "Chile", de: "Chile"},
                {id: "CN", en: "China", de: "China"},
                {id: "CM", en: "Cameroon", de: "Kamerun"},
                {id: "CD", en: "Dem. Rep. Congo", de: "Dem. Rep. Kongo"},
                {id: "CG", en: "Congo", de: "Kongo"},
                {id: "CO", en: "Colombia", de: "Kolumbien"},
                {id: "CR", en: "Costa Rica", de: "Costa Rica"},
                {id: "CU", en: "Cuba", de: "Kuba"},
                {id: "CZ", en: "Czech Republic", de: "Tschechische Republik"},
                {id: "DE", en: "Germany", de: "Deutschland"},
                {id: "DJ", en: "Djibouti", de: "Dschibuti"},
                {id: "DK", en: "Denmark", de: "Dänemark"},
                {id: "DO", en: "Dominican Republic", de: "Dominikanische Republik"},
                {id: "DZ", en: "Algeria", de: "Algerien"},
                {id: "EC", en: "Ecuador", de: "Ecuador"},
                {id: "EG", en: "Egypt", de: "Ägypten"},
                {id: "ER", en: "Eritrea", de: "Eritrea"},
                {id: "EE", en: "Estonia", de: "Estland"},
                {id: "ET", en: "Ethiopia", de: "Äthiopien"},
                {id: "FI", en: "Finland", de: "Finnland"},
                {id: "FJ", en: "Fiji", de: "Fidschi"},
                {id: "GA", en: "Gabon", de: "Gabun"},
                {id: "GB", en: "United Kingdom", de: "Großbritannien"},
                {id: "GE", en: "Georgia", de: "Georgien"},
                {id: "GH", en: "Ghana", de: "Ghana"},
                {id: "GN", en: "Guinea", de: "Guinea"},
                {id: "GM", en: "Gambia", de: "Gambia"},
                {id: "GW", en: "Guinea-Bissau", de: "Guinea-Bissau"},
                {id: "GQ", en: "Eq. Guinea", de: "Äquivalent Guinea"},
                {id: "GR", en: "Greece", de: "Griechenland"},
                {id: "GL", en: "Greenland", de: "Grönland"},
                {id: "GT", en: "Guatemala", de: "Guatemala"},
                {id: "GY", en: "Guyana", de: "Guyana"},
                {id: "HN", en: "Honduras", de: "Honduras"},
                {id: "HR", en: "Croatia", de: "Kroatien"},
                {id: "HT", en: "Haiti", de: "Haiti"},
                {id: "HU", en: "Hungary", de: "Ungarn"},
                {id: "ID", en: "Indonesia", de: "Indonesien"},
                {id: "IN", en: "India", de: "Indien"},
                {id: "IE", en: "Ireland", de: "Irland"},
                {id: "IR", en: "Iran", de: "Iran"},
                {id: "IQ", en: "Iraq", de: "Irak"},
                {id: "IS", en: "Iceland", de: "Island"},
                {id: "IL", en: "Israel", de: "Israel"},
                {id: "IT", en: "Italy", de: "Italien"},
                {id: "JM", en: "Jamaica", de: "Jamaika"},
                {id: "JO", en: "Jordan", de: "Jordanien"},
                {id: "JP", en: "Japan", de: "Japan"},
                {id: "KZ", en: "Kazakhstan", de: "Kasachstan"},
                {id: "KE", en: "Kenya", de: "Kenia"},
                {id: "KG", en: "Kyrgyzstan", de: "Kirgisistan"},
                {id: "KH", en: "Cambodia", de: "Kambodscha"},
                {id: "KR", en: "Korea", de: "Korea"},
                {id: "KW", en: "Kuwait", de: "Kuwait"},
                {id: "LA", en: "Lao PDR", de: "Laos PDR"},
                {id: "LB", en: "Lebanon", de: "Libanon"},
                {id: "LR", en: "Liberia", de: "Liberia"},
                {id: "LY", en: "Libya", de: "Libyen"},
                {id: "LK", en: "Sri Lanka", de: "Sri Lanka"},
                {id: "LS", en: "Lesotho", de: "Lesotho"},
                {id: "LT", en: "Lithuania", de: "Litauen"},
                {id: "LU", en: "Luxembourg", de: "Luxemburg"},
                {id: "LV", en: "Latvia", de: "Lettland"},
                {id: "MA", en: "Morocco", de: "Marokko"},
                {id: "MD", en: "Moldova", de: "Moldawien"},
                {id: "MG", en: "Madagascar", de: "Madagaskar"},
                {id: "MX", en: "Mexico", de: "Mexiko"},
                {id: "MK", en: "Macedonia", de: "Mazedonien"},
                {id: "ML", en: "Mali", de: "Mali"},
                {id: "MM", en: "Myanmar", de: "Myanmar"},
                {id: "ME", en: "Montenegro", de: "Montenegro"},
                {id: "MN", en: "Mongolia", de: "Mongolei"},
                {id: "MZ", en: "Mozambique", de: "Mosambik"},
                {id: "MR", en: "Mauritania", de: "Mauretanien"},
                {id: "MW", en: "Malawi", de: "Malawi"},
                {id: "MY", en: "Malaysia", de: "Malaysia"},
                {id: "NA", en: "Namibia", de: "Namibia"},
                {id: "NE", en: "Niger", de: "Niger"},
                {id: "NG", en: "Nigeria", de: "Nigeria"},
                {id: "NI", en: "Nicaragua", de: "Nicaragua"},
                {id: "NL", en: "Netherlands", de: "Niederlande"},
                {id: "NO", en: "Norway", de: "Norwegen"},
                {id: "NP", en: "Nepal", de: "Nepal"},
                {id: "NZ", en: "New Zealand", de: "Neuseeland"},
                {id: "OM", en: "Oman", de: "Oman"},
                {id: "PK", en: "Pakistan", de: "Pakistan"},
                {id: "PA", en: "Panama", de: "Panama"},
                {id: "PE", en: "Peru", de: "Peru"},
                {id: "PH", en: "Philippines", de: "Philippinen"},
                {id: "PG", en: "Papua New Guinea", de: "Papua-Neuguinea"},
                {id: "PL", en: "Poland", de: "Polen"},
                {id: "KP", en: "Dem. Rep. Korea", de: "Dem. Rep. Korea"},
                {id: "PT", en: "Portugal", de: "Portugal"},
                {id: "PY", en: "Paraguay", de: "Paraguay"},
                {id: "PS", en: "Palestine", de: "Palästina"},
                {id: "QA", en: "Qatar", de: "Katar"},
                {id: "RO", en: "Romania", de: "Rumänien"},
                {id: "RU", en: "Russia", de: "Russland"},
                {id: "RW", en: "Rwanda", de: "Ruanda"},
                {id: "EH", en: "W. Sahara", de: "W. Sahara"},
                {id: "SA", en: "Saudi Arabia", de: "Saudi-Arabien"},
                {id: "SD", en: "Sudan", de: "Sudan"},
                {id: "SS", en: "S. Sudan", de: "S. Sudan"},
                {id: "SN", en: "Senegal", de: "Senegal"},
                {id: "SL", en: "Sierra Leone", de: "Sierra Leone"},
                {id: "SV", en: "El Salvador", de: "El Salvador"},
                {id: "RS", en: "Serbia", de: "Serbien"},
                {id: "SR", en: "Suriname", de: "Suriname"},
                {id: "SK", en: "Slovakia", de: "Slowakei"},
                {id: "SI", en: "Slovenia", de: "Slowenien"},
                {id: "SE", en: "Sweden", de: "Schweden"},
                {id: "SZ", en: "Swaziland", de: "Swasiland"},
                {id: "SY", en: "Syria", de: "Syrien"},
                {id: "TD", en: "Chad", de: "Tschad"},
                {id: "TG", en: "Togo", de: "Togo"},
                {id: "TH", en: "Thailand", de: "Thailand"},
                {id: "TJ", en: "Tajikistan", de: "Tadschikistan"},
                {id: "TM", en: "Turkmenistan", de: "Turkmenistan"},
                {id: "TL", en: "Timor-Leste", de: "Timor-Leste"},
                {id: "TN", en: "Tunisia", de: "Tunesien"},
                {id: "TR", en: "Turkey", de: "Türkei "},
                {id: "TW", en: "Taiwan", de: "Taiwan"},
                {id: "TZ", en: "Tanzania", de: "Tansania"},
                {id: "UG", en: "Uganda", de: "Uganda"},
                {id: "UA", en: "Ukraine", de: "Ukraine"},
                {id: "UY", en: "Uruguay", de: "Uruguay"},
                {id: "US", en: "United States", de: "USA"},
                {id: "UZ", en: "Uzbekistan", de: "Usbekistan"},
                {id: "VE", en: "Venezuela", de: "Venezuela"},
                {id: "VN", en: "Vietnam", de: "Vietnam"},
                {id: "VU", en: "Vanuatu", de: "Vanuatu"},
                {id: "YE", en: "Yemen", de: "Jemen"},
                {id: "ZA", en: "South Africa", de: "Südafrika"},
                {id: "ZM", en: "Zambia", de: "Sambia"},
                {id: "ZW", en: "Zimbabwe", de: "Simbabwe"},
                {id: "SO", en: "Somalia", de: "Somalia"},
                {id: "GF", en: "French Guiana", de: "Französisch-Guayana"},
                {id: "FR", en: "France", de: "Frankreich"},
                {id: "ES", en: "Spain", de: "Spanien"},
                {id: "AW", en: "Aruba", de: "Aruba"},
                {id: "AI", en: "Anguilla", de: "Anguilla"},
                {id: "AD", en: "Andorra", de: "Andorra"},
                {id: "AG", en: "Antigua and Barb.", de: "Antigua und Barb."},
                {id: "BS", en: "Bahamas", de: "Bahamas"},
                {id: "BM", en: "Bermuda", de: "Bermudas"},
                {id: "BB", en: "Barbados", de: "Barbados"},
                {id: "KM", en: "Comoros", de: "Komoren "},
                {id: "CV", en: "Cape Verde", de: "Kap Verde"},
                {id: "KY", en: "Cayman Is.", de: "Kaiman Ins."},
                {id: "DM", en: "Dominica", de: "Dominica"},
                {id: "FK", en: "Falkland Is.", de: "Falkland Ins."},
                {id: "FO", en: "Faeroe Is.", de: "Faeroe Ins."},
                {id: "GD", en: "Grenada", de: "Grenada"},
                {id: "HK", en: "Hong Kong", de: "Hongkong"},
                {id: "KN", en: "St. Kitts and Nevis", de: "St. Kitts and Nevis"},
                {id: "LC", en: "Saint Lucia", de: "Saint Lucia"},
                {id: "LI", en: "Liechtenstein", de: "Liechtenstein"},
                {id: "MV", en: "Maldives", de: "Malediven "},
                {id: "MT", en: "Malta", de: "Malta"},
                {id: "MS", en: "Montserrat", de: "Montserrat"},
                {id: "MU", en: "Mauritius", de: "Mauritius"},
                {id: "NC", en: "New Caledonia", de: "Neukaledonien"},
                {id: "NR", en: "Nauru", de: "Nauru"},
                {id: "PN", en: "Pitcairn Is.", de: "Pitcairn Ins."},
                {id: "PR", en: "Puerto Rico", de: "Puerto Rico"},
                {id: "PF", en: "Fr. Polynesia", de: "Fr. Polynesien"},
                {id: "SG", en: "Singapore", de: "Singapur"},
                {id: "SB", en: "Solomon Is.", de: "Salomon Ins."},
                {id: "ST", en: "São Tomé and Principe", de: "São Tomé und Principe"},
                {id: "SX", en: "Sint Maarten", de: "Sint Maarten"},
                {id: "SC", en: "Seychelles", de: "Seychellen"},
                {id: "TC", en: "Turks and Caicos Is.", de: "Turks and Caicos Ins."},
                {id: "TO", en: "Tonga", de: "Tonga"},
                {id: "TT", en: "Trinidad and Tobago", de: "Trinidad and Tobago"},
                {id: "VC", en: "St. Vin. and Gren.", de: "St. Vin. und Gren."},
                {id: "VG", en: "British Virgin Is.", de: "British Virgin Ins."},
                {id: "VI", en: "U.S. Virgin Is.", de: "U.S. Virgin Ins."},
                {id: "CY", en: "Cyprus", de: "Zypern"},
                {id: "RE", en: "Reunion", de: "Reunion"},
                {id: "YT", en: "Mayotte", de: "Mayotte"},
                {id: "MQ", en: "Martinique", de: "Martinique"},
                {id: "GP", en: "Guadeloupe", de: "Guadeloupe"},
                {id: "CW", en: "Curaco", de: "Curaco "},
                {id: "IC", en: "Canary Islands", de: "Kanarische Inseln"},
                {id: "99", en: "33", de: "33"},
            ];
            $('#map').find('.maplink').each(function () {
                let mapname = $(this).attr('data-name');
                for (var i = 0; i < countries.length; i++) {
                    if (mapname == countries[i].en) {
                        if (lang == 'de') {
                            $(this).attr('data-name', countries[i].de);
                        }
                        if (lang == 'en') {
                            $(this).attr('data-name', countries[i].en);
                        }
                    }
                }
            });
            $('#contactlist').find('.c-cat').each(function () {
                let cats = $(this).attr('data-category').toString().split(','),
                    tcats = [];
                for (let i = 0; i < cats.length; i++) {
                    for (let n = 0; n < countries.length; n++) {
                        if (cats[i] == countries[n].en) {
                            if (lang == 'de') {
                                tcats.push(countries[n].de);
                            }
                            if (lang == 'en') {
                                tcats.push(countries[n].en);
                            }
                        }
                    }
                }
                let nstr = tcats.join(','),
                    cstr = tcats.join(' | ');
                $(this).attr('data-category', nstr);
                $(this).find('h5').text(cstr);
            });

            var width = $('#header').width();
            if(width > 992) {
                $('#map').find('.maplink').each(function() {
                    $(this).attr('data-bs-title', $(this).attr('data-name'));
                });
                let tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
                let tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
            }

            let achar = $('#alphabar').find('.active').text();

            function showContacts(cname) {
                let clist = $('#contactlist > .row'),
                    found = false;
                clist.find('.c-cat').each(function () {
                    $(this).addClass('d-none');
                    let show = false,
                        cats = $(this).attr('data-category').toString().split(','),
                        casc = [];
                    for (let i = 0; i < cats.length; i++) {
                        if (cname !== undefined) {
                            if (cats[i] == cname) {
                                show = true;
                                found = true;
                                casc.push(cname);
                                cats.splice(i, 1);
                            }
                        } else {
                            let tchar = cats[i].charAt(0);
                            if (tchar == 'Ö') tchar = 'O';
                            if (tchar == achar) {
                                show = true;
                                found = true;
                                casc.push(cats[i]);
                                cats.splice(i, 1);
                                i--;
                            }
                        }
                    }
                    if (show == true) {
                        casc.push.apply(casc, cats);
                        let cstr = casc.join(' | ');
                        $(this).find('h5').text(cstr);
                        $(this).removeClass('d-none');
                    }
                    if (casc.length) {
                        $(this).attr('data-sortcats', casc);
                    } else {
                        $(this).attr('data-sortcats', cats);
                    }
                });
                if (found == true) {
                    clist.find('.c-cat').sort(function (a, b) {
                        if ($(a).attr('data-sortcats').toLowerCase().toString().split(',')[0] > $(b).attr('data-sortcats').toLowerCase().toString().split(',')[0]) return 1;
                        if ($(a).attr('data-sortcats').toLowerCase().toString().split(',')[0] < $(b).attr('data-sortcats').toLowerCase().toString().split(',')[0]) return -1;
                        if ($(a).attr('data-position') > $(b).attr('data-position')) return 1;
                        if ($(a).attr('data-position') < $(b).attr('data-position')) return -1;
                    }).appendTo(clist);
                } else {
                    if (cname !== undefined && cname.length != -1) {
                        clist.find('.c-cat[data-category~="33"]').removeClass('d-none').find('h5').html(cname);
                    } else {
                        clist.find('.c-cat[data-category~="33"]').removeClass('d-none').find('h5').html('');
                    }
                }
            }

            showContacts();
            /*
                        $(document).on('click', '#alphabar>a', function (e) {
                            e.preventDefault();
                            $('#alphabar').find('.active').removeClass('active');
                            $(this).addClass('active');
                            achar = $(this).text();
                            showContacts();
                        });
            */
            let isUpdatingFromMap = false;
            let mouseStartX = 0;
            let mouseStartY = 0;
            let tolerance = 10;  // tolerance in pixel for touch events

            function clickMap (event) {
                if (event.target.classList.contains('maplink')) {
                    $('#worldmap path').removeClass('active')
                    if (typeof searchBoxSelect !== 'undefined') {
                        $('#worldmap path[data-id="' + searchBoxSelect + '"]').addClass('active');
                    } else {
                        event.target.classList.add('active');
                    }
                }
                cname = event.target.getAttribute('data-name');
                cid = event.target.getAttribute('data-id');
                /*
                var fchar = cname.slice(0,1);
                $('#alphabar>a').each(function() {
                    if($(this).hasClass('active')) {
                        $(this).removeClass('active');
                    }
                    if($(this).text() == fchar) {
                        $(this).addClass('active');
                    }
                });
                */

                if ($('.js-searchBox').length) {
                    if($('.searchBoxElement').find('[data-selected="on"]').attr('data-searchval') != cid) {
                        isUpdatingFromMap = true;
                        $('.js-searchBox').val(cid).change();
                        isUpdatingFromMap = false;
                    }
                }

                showContacts(cname);
                $('html,body').animate({ scrollTop: $('#map+.container').offset().top-140 }, 600);
                event.stopImmediatePropagation();
            }

            $('.map-container .maplink').on('pointerdown', function(event) {
                mouseStartX = event.clientX;
                mouseStartY = event.clientY;
                $(document).on("pointerup", function (upEvent) {
                    const diffX = Math.abs(upEvent.clientX - mouseStartX);
                    const diffY = Math.abs(upEvent.clientY - mouseStartY);
                    if ((diffX <= tolerance && diffY <= tolerance) || (mouseStartX === undefined && mouseStartY === undefined)) {
                        clickMap(upEvent);
                    }
                    $(document).off("pointerup");
                });
            });

            $('.map-container .maplink').on('touchstart', function(event) {
                if (!window.PointerEvent) {
                    mouseStartX = event.clientX;
                    mouseStartY = event.clientY;

                    $(document).on("touchend", function (upEvent) {
                        const diffX = Math.abs(upEvent.clientX - mouseStartX);
                        const diffY = Math.abs(upEvent.clientY - mouseStartY);

                        if ((diffX <= tolerance && diffY <= tolerance) || (mouseStartX === undefined && mouseStartY === undefined)) {
                            clickMap(upEvent);

                        }
                        $(document).off("touchend");
                    });
                } else {
                    event.preventDefault();
                }
            });

            var wmap = document.querySelector('.world-map .map-container');
            const panzoom = Panzoom(wmap, {
                maxScale: 5,
                minScale: 1,
                isSVG: true,
            });

            function resetWorldMap () {
                panzoom.reset();
                $('#worldmap path').removeClass('active');
                document.querySelector('.js-searchBox').selectedIndex = -1;
            }

            $('.world-map .zoom-in').on('click', panzoom.zoomIn);
            $('.world-map .zoom-out').on('click', panzoom.zoomOut);
            $('.world-map .reset').on('click', resetWorldMap);


            if ($('.js-searchBox').length) {
                // set countries as options
                const lang = document.documentElement.lang || 'en';
                const select = document.querySelector('.js-searchBox');

                if(lang === 'de') {
                    countries.sort(function(a, b) {
                        var key1 = a.de;
                        var key2 = b.de;
                        return key1.localeCompare(key2);
                    });
                } else {
                    countries.sort(function(a, b) {
                        var key1 = a.en;
                        var key2 = b.en;
                        return key1.localeCompare(key2);
                    });
                }

                countries.forEach(country => {
                    if(country.id !== "99") {
                        const option = document.createElement('option');
                        option.value = country.id;
                        option.textContent = country[lang] || country.en; // Fallback auf Englisch
                        option.selected = false;

                        select.appendChild(option);
                    }
                });
                select.selectedIndex = -1;
                // init searchBox
                $('.js-searchBox').searchBox({ elementWidth: '280',optionMaxSize:300});
                if(lang === "de") {
                    $('.select-wrap input').attr('placeholder', 'Land eingeben z.B. Deutschland');
                } else {
                    $('.select-wrap input').attr('placeholder', 'Enter country e.g. Germany');
                }

                let selectWrapHeight = $('.select-wrap').innerHeight();
                $('.select-wrap-chevron').css('max-height', selectWrapHeight + 'px');
                $('.select-wrap input').focus(function () {
                    $('.select-wrap-chevron.down').toggle();
                    $('.select-wrap-chevron.up').toggle();
                });

                // Event für Verlassen des Fokus (on unfocus)
                $('.select-wrap input').blur(function () {
                    $('.select-wrap-chevron.up').toggle();
                    $('.select-wrap-chevron.down').toggle();
                });

                $('.js-searchBox').change(function() {
                    if (!isUpdatingFromMap) {
                        let searchBoxSelect = $(this).val();
                        if (searchBoxSelect !== "") {
                            $('#worldmap path[data-id="' + searchBoxSelect + '"]').trigger('pointerdown');
                            $('#worldmap path[data-id="' + searchBoxSelect + '"]').trigger('pointerup');
                            panzoom.reset();
                        }
                    }
                });
            }

        }



        if($('#timeline').length) {
            $(window).scroll(function() {
                $('.timeline-item').each(function() {
                    let boi = $(this).position().top + $(this).outerHeight(),
                        bow = $(window).scrollTop(); + winheight;
                    if(bow > boi) {
                        $(this).animate({'opacity':'1'},1200);
                    }
                });
            });
        }

        let focusImages = $('.focuspoint');
        if (focusImages.length) {
            focusImages.focusPoint();
        }

        if($('.parallax-collage').length) {
            $('.parallax-collage').each(function () {
                if(!$('.picture--4', this).length) {
                    $(".picture--3", this).css({'transform': 'translate(-75%,-15%)'});
                    if (!$(".picture--3", this).length) {
                        if (!$(".picture--2", this).length) {
                            $('.picture', this).css('max-width', 'unset');
                            $(".picture--1", this).css({'transform': 'translate(-50%,-50%)', 'width': ' 100%'});
                        } else {
                            $('.picture', this).css('max-width', '48%');
                            $(".picture--1", this).css({'transform': 'translate(-90%,-70%)'});
                            $(".picture--2", this).css({'transform': 'translate(0%,-30%)'});
                        }
                    }
                } else {
                    $(".picture--3", this).css({'transform': 'translate(-110%,-15%)'});
                }
            });
            $('.parallax-collage').each(function(){
                if(!$('.picture--4', this).length) {
                    $(".picture--3", this).css({'transform': 'translate(-75%,-15%)'});
                } else {
                    $(".picture--3", this).css({'transform': 'translate(-110%,-15%)'});
                }
            });
            $(document).on("mousemove", function (event) {
                $(".parallax-collage img").each(function () {
                    const shift = $(this);
                    const position = shift.attr("value");
                    const x = (window.innerWidth - event.pageX * position) / 1000;
                    const y = ((window.innerHeight - (wintotop - event.pageY)) * position) / 1000;
                    shift.css("transform", `translateX(${x}px) translateY(${y}px)`);
                });
            });
        }

        $(document).on('click', '.show-more', function (e) {
            e.preventDefault();
            e.stopPropagation(e);
            let showRow = $(this).parent().next('.show-more-row');
            showRow.find('.m-item').each(function() {
                $(this).removeClass('d-none');
            });
            showRow.addClass('show');
            $('html,body').animate({ scrollTop: showRow.offset().top-140 }, 600);
            $(this).fadeOut().remove();
        });

        $(document).on('click', '.nav-link[target="_blank"], .subnav-link[target="_blank"], .meganav-link[target="_blank"]', function (e) {
            e.preventDefault(e);
            e.stopPropagation(e);
            var target = $(this).attr('href');
            if (target.indexOf('https://') != -1) {
                if (target.indexOf('33pb.de') != -1) {
                    window.location = target;
                } else {
                    $('#forwardInfoPopup').modal('show');
                    $(document).on('click', '#forwardInfoPopup .btn', function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        if ($(this).hasClass('confirm')) {
                            $('#forwardInfoPopup').modal('hide');
                            window.open(target, '_blank');
                        }
                    });
                }
            } else {
                window.location = target;
            }
        });

        $(document).on('hidden.bs.modal', '[data-video-modal]', function () {
            $(this).find('video').each(function () {
                this.pause();
                this.currentTime = 0;
            });
        });


        if($('.circle-box').length) {
            $(window).scroll(function() {
                $('.circle-box').each(function(i, el) {
                    var el = $(el);
                    if (el.isInViewport()) {
                        el.addClass('animate');
                    } else {
                        el.removeClass('animate');
                    }
                });
            });
        }

//        let forms = document.querySelectorAll('form');
//        let scriptsLoaded = false;
//
//        function loadScript(url) {
//            let script = document.createElement('script');
//            script.type = 'module';
//            script.src = url;
//            document.head.appendChild(script);
//        }
//
//        if (forms.length > 0) {
//            forms.forEach(form => {
//                let inputs = form.querySelectorAll('input, textarea, select');
//
//                inputs.forEach(input => {
//                    input.addEventListener('input', function(event) {
//                        if (!scriptsLoaded) {
//                            loadScript('/typo3conf/ext/ns_friendlycaptcha/Resources/Public/JavaScript/widget.module.min.js');
//                            scriptsLoaded = true;
//                        }
//                    });
//                });
//            });
//        }

    });

    $(window).on('load', function () {

        // temporary btn-lead fixing
        $('.btn-lead').each(function () {
            if (!$(this).has('span').length) {
                $(this).wrapInner('<span></span>');
            }
        });

    });



    $.fn.isInViewport = function() {
        let elementTop = $(this).offset().top,
            elementBottom = elementTop + $(this).outerHeight(),
            viewportTop = $(window).scrollTop(),
            viewportBottom = viewportTop + $(window).height();
        return elementBottom > viewportTop && elementTop < viewportBottom;
    };
    $.fn.getUrlParameter = function (sParam) {
        var sPageURL = window.location.search.substring(1),
            sURLVariables = sPageURL.split('&'),
            sParameterName,
            i;

        for (i = 0; i < sURLVariables.length; i++) {
            sParameterName = sURLVariables[i].split('=');

            if (sParameterName[0] === sParam) {
                return typeof sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
            }
        }
        return false;
    };

})(jQuery);