CREATE DATABASE IF NOT EXISTS unifecaf_flix
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE unifecaf_flix;

CREATE TABLE IF NOT EXISTS filmes (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(150) NOT NULL,
  sinopse TEXT NOT NULL,
  genero VARCHAR(80) NOT NULL,
  ano_lancamento INT NOT NULL,
  classificacao VARCHAR(20) NULL,
  PRIMARY KEY (id)
);

INSERT INTO filmes (nome, sinopse, genero, ano_lancamento, classificacao) VALUES
('A Origem', 'Um ladrão especializado em invadir sonhos recebe a missão de implantar uma ideia na mente de uma pessoa.', 'Ficção científica', 2010, '14 anos'),
('Interestelar', 'Uma equipe de exploradores viaja por um buraco de minhoca em busca de um novo lar para a humanidade.', 'Ficção científica', 2014, '10 anos'),
('O Poderoso Chefão', 'A história da família mafiosa Corleone e de sua trajetória no crime organizado.', 'Drama', 1972, '16 anos'),
('Parasita', 'Duas famílias de realidades sociais distintas têm seus caminhos cruzados de forma inesperada.', 'Suspense', 2019, '16 anos'),
('Toy Story', 'Brinquedos ganham vida quando os humanos não estão por perto e vivem diversas aventuras.', 'Animação', 1995, 'Livre'),
('Matrix', 'Um programador descobre que a realidade que conhece é uma simulação controlada por máquinas.', 'Ficção científica', 1999, '14 anos');
