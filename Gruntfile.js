module.exports = function(grunt) {

  // Configurações das tarefas
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    // Compilação do LESS
    less: {
      development: {
        files: {
          "dist/css/style.css": "src/less/style.less"
        }
      }
    },

    // Minificação de JS
    uglify: {
      my_target: {
        files: {
          'dist/js/script.min.js': ['src/js/script.js']
        }
      }
    }
  });

  // Carregar plugins do Grunt
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');

  // Registrar tarefas
  grunt.registerTask('default', ['less', 'uglify']);
};
