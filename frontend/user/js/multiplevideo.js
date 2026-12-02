jwplayer("player1").setup({
  playlist: [{
    file: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    }],
        width: 300,
        aspectratio: '16:9',
        events: {
onPlay: function() {
jwplayer('player2').stop();jwplayer('player3').stop();
},
          onComplete: function() {
            //something can happen at the end of the video here if you'd like.
          }
        },
      });

jwplayer("player2").setup({
  playlist: [{
    file: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
    }],
        width: 300,
        aspectratio: '16:9',
        events: {
onPlay: function() {
jwplayer('player1').stop();jwplayer('player3').stop();
},
          onComplete: function() {
            //something can happen at the end of the video here if you'd like.
          }
        },
      });


jwplayer("player3").setup({
  playlist: [{
    file: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
    }],
        width: 300,
        aspectratio: '16:9',
        events: {
onPlay: function() {
jwplayer('player1').stop();jwplayer('player2').stop();
},
          onComplete: function() {
            //something can happen at the end of the video here if you'd like.
          }
        },
      });