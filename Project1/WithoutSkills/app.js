// Personal Task Tracker - AngularJS frontend
(function () {
  'use strict';

  var app = angular.module('taskTracker', ['ngRoute']);

  // --- Routing ---
  app.config(['$routeProvider', function ($routeProvider) {
    $routeProvider
      .when('/', { templateUrl: 'home.html' })
      .when('/add', { templateUrl: 'add.html' })
      .when('/view', { templateUrl: 'view.html' })
      .otherwise({ redirectTo: '/' });
  }]);

  // --- Data service ---
  app.factory('TaskService', ['$http', function ($http) {
    var base = '/api/tasks';
    return {
      create: function (task) { return $http.post(base, task); },
      list: function () { return $http.get(base); },
      updateStatus: function (id, status) {
        return $http.put(base + '/' + id + '/status', { status: status });
      }
    };
  }]);

  // --- Filter to turn a status into a CSS-friendly class suffix ---
  app.filter('statusClass', function () {
    return function (status) {
      return (status || '').toLowerCase().replace(/\s+/g, '-');
    };
  });

  // --- Add Task controller ---
  app.controller('AddTaskController', ['$scope', '$location', 'TaskService',
    function ($scope, $location, TaskService) {
      $scope.task = { name: '', description: '' };
      $scope.successMsg = '';
      $scope.errorMsg = '';

      // Submit is disabled unless both fields have non-whitespace content
      $scope.isValid = function () {
        return !!($scope.task.name && $scope.task.name.trim()) &&
               !!($scope.task.description && $scope.task.description.trim());
      };

      $scope.submit = function () {
        if (!$scope.isValid()) { return; }
        $scope.errorMsg = '';
        TaskService.create($scope.task).then(function () {
          // Go straight to the task list after a successful save
          $location.path('/view');
        }, function (res) {
          $scope.errorMsg = (res.data && res.data.error) || 'Failed to save task.';
        });
      };
    }]);

  // --- View Tasks controller ---
  app.controller('ViewTasksController', ['$scope', 'TaskService',
    function ($scope, TaskService) {
      $scope.tasks = [];
      $scope.statusFilter = ''; // '' = show all

      // Predicate for the status dropdown: empty filter means no filtering,
      // otherwise match the status exactly.
      $scope.matchesFilter = function (task) {
        return !$scope.statusFilter || task.status === $scope.statusFilter;
      };

      function load() {
        TaskService.list().then(function (res) {
          $scope.tasks = res.data;
          // Remember each task's saved status so we can detect changes
          $scope.tasks.forEach(function (t) { t.savedStatus = t.status; });
        });
      }

      // The Update button only shows when the dropdown differs from the saved value
      $scope.isDirty = function (task) {
        return task.status !== task.savedStatus;
      };

      $scope.updateStatus = function (task) {
        TaskService.updateStatus(task.id, task.status).then(function (res) {
          task.status = res.data.status;      // sync with persisted value
          task.savedStatus = res.data.status; // now clean -> hides the button
        });
      };

      load();
    }]);
})();
