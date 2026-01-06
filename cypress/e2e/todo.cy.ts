import TodoPage from '../pages/todoPage';

describe('TodoMVC - Cypress TypeScript Automation', () => {

  beforeEach(() => {
    TodoPage.visit();
  });

  it('TC_01: Add a new todo', () => {
    TodoPage.addTodo('Buy milk');

    TodoPage.todoItems()
      .should('have.length', 1)
      .and('contain.text', 'Buy milk');
  });

  it('TC_02: Add multiple todos', () => {
    TodoPage.addTodo('Task 1');
    TodoPage.addTodo('Task 2');
    TodoPage.addTodo('Task 3');

    TodoPage.todoItems().should('have.length', 3);
    TodoPage.todoItems().eq(0).should('contain.text', 'Task 1');
    TodoPage.todoItems().eq(1).should('contain.text', 'Task 2');
    TodoPage.todoItems().eq(2).should('contain.text', 'Task 3');
  });

  it('TC_03: Toggle todo completion', () => {
    TodoPage.addTodo('Toggle task');

    TodoPage.toggleTodo(0);
    TodoPage.todoItems().eq(0).should('have.class', 'completed');

    TodoPage.toggleTodo(0);
    TodoPage.todoItems().eq(0).should('not.have.class', 'completed');
  });

  it('TC_04: Edit an existing todo', () => {
    TodoPage.addTodo('Old task');
    TodoPage.editTodo(0, 'Updated task');

    TodoPage.todoItems()
      .should('have.length', 1)
      .and('contain.text', 'Updated task');
  });

  it('TC_05: Delete a todo', () => {
    TodoPage.addTodo('Delete me');
    TodoPage.addTodo('Keep me');

    TodoPage.deleteTodo(0);

    TodoPage.todoItems()
      .should('have.length', 1)
      .and('contain.text', 'Keep me');
  });

  it('TC_06: Clear completed todos', () => {
    TodoPage.addTodo('Completed task');
    TodoPage.addTodo('Active task');

    TodoPage.toggleTodo(0);
    TodoPage.clearCompleted();

    TodoPage.todoItems()
      .should('have.length', 1)
      .and('contain.text', 'Active task');
  });

  it('TC_07: Filter todos', () => {
    TodoPage.addTodo('Task A');
    TodoPage.addTodo('Task B');

    TodoPage.toggleTodo(0);

    TodoPage.filterActive();
    TodoPage.todoItems().should('have.length', 1);

    TodoPage.filterCompleted();
    TodoPage.todoItems().should('have.length', 1);

    TodoPage.filterAll();
    TodoPage.todoItems().should('have.length', 2);
  });

});
