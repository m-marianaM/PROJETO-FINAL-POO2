package br.edu.ifgoias.academico.resources;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifgoias.academico.dto.AlunoDTO;
import br.edu.ifgoias.academico.dto.PageDTO;
import br.edu.ifgoias.academico.services.AlunoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/alunos")
@Tag(name = "Aluno", description = "API para gerenciamento de alunos")
public class AlunoResource {

	@Autowired
	private AlunoService alunoService;

	@GetMapping
	@Operation(summary = "Listar alunos paginado")
	public ResponseEntity<PageDTO<AlunoDTO>> listaAlunos(
			@RequestParam(defaultValue = "0") int page,
			@RequestParam(defaultValue = "10") int size,
			@RequestParam(defaultValue = "") String search) {
		
		Pageable pageable = PageRequest.of(page, size, Sort.by("nome").ascending());
		PageDTO<AlunoDTO> pageDTO = alunoService.findAllPaged(search, pageable);
		
		return ResponseEntity.status(HttpStatus.OK).body(pageDTO);
	}

	@GetMapping("/{id}")
	@Operation(summary = "Buscar aluno por ID")
	public ResponseEntity<AlunoDTO> buscaAluno(@PathVariable Integer id) {
		AlunoDTO alunoDTO = alunoService.findById(id);
		return ResponseEntity.status(HttpStatus.OK).body(alunoDTO);
	}

	@PostMapping
	@Operation(summary = "Cadastrar novo aluno")
	public ResponseEntity<AlunoDTO> inserirAluno(@Valid @RequestBody AlunoDTO alunoDTO) {
		AlunoDTO newAlunoDTO = alunoService.insert(alunoDTO);
		return ResponseEntity.status(HttpStatus.CREATED).body(newAlunoDTO);
	}

	@PutMapping("/{id}")
	@Operation(summary = "Atualizar aluno")
	public ResponseEntity<AlunoDTO> atualizarAluno(@PathVariable Integer id, @Valid @RequestBody AlunoDTO alunoDTO) {
		AlunoDTO updatedAlunoDTO = alunoService.update(id, alunoDTO);
		return ResponseEntity.status(HttpStatus.OK).body(updatedAlunoDTO);
	}

	@DeleteMapping("/{id}")
	@Operation(summary = "Excluir aluno")
	public ResponseEntity<Void> excluirAluno(@PathVariable Integer id) {
		alunoService.delete(id);
		return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
	}
}
