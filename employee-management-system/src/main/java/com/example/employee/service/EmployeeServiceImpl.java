package com.example.employee.service;
import com.example.employee.dto.EmployeeDTO; import com.example.employee.entity.Employee; import com.example.employee.repository.EmployeeRepository;
import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal; import java.time.LocalDate; import java.util.List; import java.util.Set;
@Service @Transactional
public class EmployeeServiceImpl implements EmployeeService{
 private final EmployeeRepository repo;
 public EmployeeServiceImpl(EmployeeRepository repo){this.repo=repo;}
 private static final Set<BigDecimal> ALLOWED_SALARIES = Set.of(
     new BigDecimal("15000"), new BigDecimal("20000"), new BigDecimal("25000"),
     new BigDecimal("30000"), new BigDecimal("35000"), new BigDecimal("40000"),
     new BigDecimal("50000"), new BigDecimal("60000"), new BigDecimal("75000"),
     new BigDecimal("100000"));
 private void validateChoices(EmployeeDTO d) {
     if (d.getEmpName() == null || !d.getEmpName().matches("[A-Za-z ]{1,100}") || d.getEmpName().trim().isEmpty())
         throw new IllegalArgumentException("Invalid employee name. Use letters and spaces only.");
     if (d.getDoj() == null || d.getDoj().isAfter(LocalDate.now()))
         throw new IllegalArgumentException("Joining date cannot be in the future.");
     if (!Set.of("Male", "Female", "Other").contains(d.getGender()))
         throw new IllegalArgumentException("Please choose a valid gender.");
     if (d.getBsalary() == null || ALLOWED_SALARIES.stream().noneMatch(option -> option.compareTo(d.getBsalary()) == 0))
         throw new IllegalArgumentException("Please choose a salary from the available options.");
 }
 private Employee toEntity(EmployeeDTO d){validateChoices(d);return new Employee(d.getEmpName().trim(),d.getDoj(),d.getGender(),d.getBsalary());}
 private EmployeeDTO toDTO(Employee e){return new EmployeeDTO(e.getEmpno(),e.getEmpName(),e.getDoj(),e.getGender(),e.getBsalary());}
 public EmployeeDTO create(EmployeeDTO d){return toDTO(repo.save(toEntity(d)));}
 @Transactional(readOnly=true) public List<EmployeeDTO> getAll(){return repo.findAll().stream().map(this::toDTO).toList();}
 @Transactional(readOnly=true) public EmployeeDTO getById(Long id){return toDTO(repo.findById(id).orElseThrow(()->new RuntimeException("Employee not found: "+id)));}
 public EmployeeDTO update(Long id,EmployeeDTO d){validateChoices(d);Employee e=repo.findById(id).orElseThrow(()->new RuntimeException("Employee not found: "+id));e.setEmpName(d.getEmpName());e.setDoj(d.getDoj());e.setGender(d.getGender());e.setBsalary(d.getBsalary());return toDTO(repo.save(e));}
 public void delete(Long id){if(!repo.existsById(id))throw new RuntimeException("Employee not found: "+id);repo.deleteById(id);}
 @Transactional(readOnly=true) public List<EmployeeDTO> byPrefix(String letter){return repo.findByEmpNameStartingWithIgnoreCase(letter).stream().map(this::toDTO).toList();}
 @Transactional(readOnly=true) public List<EmployeeDTO> byExperience(int years){if(years<0)throw new IllegalArgumentException("Years must be zero or more");LocalDate cutoff=LocalDate.now().minusYears(years);return repo.findByDojBefore(cutoff).stream().map(this::toDTO).toList();}
 @Transactional(readOnly=true) public List<EmployeeDTO> bySalary(BigDecimal salary){return repo.findByBsalaryGreaterThanEqual(salary).stream().map(this::toDTO).toList();}
}