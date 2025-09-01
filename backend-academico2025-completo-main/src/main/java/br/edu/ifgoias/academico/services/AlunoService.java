package br.edu.ifgoias.academico.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.edu.ifgoias.academico.dto.AlunoDTO;
import br.edu.ifgoias.academico.dto.AlunoMapper;
import br.edu.ifgoias.academico.dto.PageDTO;
import br.edu.ifgoias.academico.entities.Aluno;
import br.edu.ifgoias.academico.repositories.AlunoRepository;
import br.edu.ifgoias.academico.services.exceptions.DatabaseException;
import br.edu.ifgoias.academico.services.exceptions.ResourceNotFoundException;

@Service
public class AlunoService {

	@Autowired
	private AlunoRepository alunoRepository;
	
	@Autowired
	private AlunoMapper alunoMapper;
	
	@Transactional(readOnly = true)
	public PageDTO<AlunoDTO> findAllPaged(String nome, Pageable pageable) {
		Page<Aluno> page;
		
		if (nome == null || nome.trim().isEmpty()) {
			page = alunoRepository.findAll(pageable);
		} else {
			page = alunoRepository.findByNomeContainingIgnoreCase(nome.trim(), pageable);
		}
		
		Page<AlunoDTO> pageDTO = page.map(x -> alunoMapper.toDTO(x));
		return new PageDTO<>(
				pageDTO.getContent(), 
				pageDTO.getTotalPages(),
				pageDTO.getTotalElements(), 
				pageDTO.getSize(), 
				pageDTO.getNumber()
		);
	}
	
	@Transactional(readOnly = true)
	public AlunoDTO findById(Integer id) {
		Optional<Aluno> obj = alunoRepository.findById(id);
		Aluno entity = obj.orElseThrow(() -> new ResourceNotFoundException("Aluno não encontrado"));
		return alunoMapper.toDTO(entity);
	}
	
	@Transactional
	public AlunoDTO insert(AlunoDTO dto) {
		Aluno entity = alunoMapper.toEntity(dto);
		entity.setIdaluno(null); // Garantir que é uma inserção
		entity = alunoRepository.save(entity);
		return alunoMapper.toDTO(entity);
	}
	
	@Transactional
	public AlunoDTO update(Integer id, AlunoDTO dto) {
		try {
			Optional<Aluno> optionalAluno = alunoRepository.findById(id);
			if (!optionalAluno.isPresent()) {
				throw new ResourceNotFoundException("Aluno não encontrado");
			}
			
			Aluno entity = optionalAluno.get();
			entity.setNome(dto.getNome());
			entity.setSexo(dto.getSexo());
			entity.setDt_nasc(dto.getDt_nasc());
			
			entity = alunoRepository.save(entity);
			return alunoMapper.toDTO(entity);
		} catch (Exception e) {
			throw new DatabaseException("Erro ao atualizar aluno");
		}
	}
	
	@Transactional
	public void delete(Integer id) {
		if (!alunoRepository.existsById(id)) {
			throw new ResourceNotFoundException("Aluno não encontrado");
		}
		
		try {
			alunoRepository.deleteById(id);
		} catch (Exception e) {
			throw new DatabaseException("Erro ao excluir aluno. Verifique se não há dependências.");
		}
	}
}
